import express from "express";
import cors from "cors";
import apiRouter from "./routes/apiRouter.js";
import path from "path";
import productModule from "./modals/ProductModel.js";
import DBConnection from "./db/dbConnection.js";
import passport from "passport";
import categoryRouter from "./routes/categoryRouter.js";
import local from "passport-local";
import userModel from "./modals/Usermodel.js";
import bodyParser from "body-parser";
import Jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import userRouter from "./routes/userRouter.js";
import { Server } from "socket.io";
import adminRouter from "./routes/adminRouter.js";
import session from "express-session";
import { sendMail } from "./middlewares/nodeMailer.js";
import googleAuth20 from "passport-google-oauth20";
const GoogleStratagy = googleAuth20.Strategy;

import bcrypt from "bcrypt";
import { createServer } from "http";
import { CLIENT_RENEG_LIMIT } from "tls";
const app = express();
// const httpServer = createServer(app)

// const io = new Server(httpServer ,  { cors: { origin: ["https://buyandgrabx.vercel.app","http://localhost:3000"] , credentials : true}})

const LocalStrategy = local.Strategy;
const port = process.env.PORT || 8000;
const __dirname = path.resolve();
//middle-wares

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  session({
    secret: "",
    resave: true,
    saveUninitialized: true,
    cookie: { maxAge: 1000 * 60 * 60 * 24 },
  })
);
app.use(
  cors({
    origin: ["https://buyandgrabv.vercel.app", "http://localhost:3000"],
    credentials: true, //access-control-allow-credentials:true
    optionSuccessStatus: 200,
  })
);

app.use(passport.initialize());
app.use(passport.session());

// some changes

// io.on('connect', (socket) => {
//   console.log("user connected" , socket.id)
//   socket.emit('User_connected' , socket.id)
//   socket.emit('timeIs' , Date.now().toLocaleString())

//   socket.on('disconnect', () => {
//       console.log('user disconnected')

//   })
// })

app.use("/api/v1", apiRouter);
app.use("/user", userRouter);
app.use("/category", categoryRouter);
app.use("/user/admin", adminRouter);
app.use("/", express.static(path.join(__dirname, "/public")));

passport.use(
  new LocalStrategy(function (username, password, done) {
    userModel.findOne({ email: username }, async function (err, user) {
      console.log(user);
      if (err) {
        return done(err);
      }
      if (!user) {
        return done(null, false);
      }
      if (!(await bcrypt.compare(password, user.password))) {
        return done(null, false);
      }
      return done(null, user);
    });
  })
);

passport.use(
  new GoogleStratagy(
    {
      clientID:
        
      clientSecret: "",
      callbackURL: "/auth/google/callback",
      // callbackURL: "http://localhost:8000/auth/google/callback",
      scope: ["profile", "email"],
    },
    async function (accessToken, refreshToken, profile, cb) {
      const newUser = new userModel({
        googleId: profile.id,
        firstName: profile._json.given_name,
        lastName: profile._json.family_name,
        email: profile._json.email,
        profilePic: profile._json.picture,
      });

      try {
        const user = await userModel.findOne({ googleId: profile.id });
        if (user) {
          return cb(null, user);
        } else {
          const user = await newUser.save();
          return cb(null, user);
        }
      } catch (error) {
        console.log(error);
      }
    }
  )
);

passport.serializeUser(function (user, done) {
  return done(null, user.id);
});

passport.deserializeUser(function (id, done) {
  console.log("deserializing", id);
  userModel.findById(id, function (err, user) {
    return done(err, user);
  });
});

app.get("/", (req, res) => {
  res.send("HOmepage ...");
});

app.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

app.get(
  "/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/login" }),
  async function (req, res) {
    // Successful authentication, redirect home.
    res.redirect("https://buyandgrabx.vercel.app/loggedin");
  }
);

app.post(
  "/login",
  passport.authenticate("local", { failureRedirect: "/login" }),
  async function (req, res) {
    const token = await req.user.AuthUser();
    res.status(200).json({ token: token, _id: req.user._id });
  }
);

app.get("/login", (req, res) => {
  res.send({ err: "Your are not login redirect to login page" });
});

app.post("/signup", async (req, res) => {
  const { email, password } = req.body;
  const userExists = await userModel.findOne({ email });
  if (userExists) {
    return res.status(200).json({ msg: "Email Already Regsitered !" });
  }
  const passHash = await bcrypt.hash(password, 10);
  const reqBody = new userModel({
    email,
    password: passHash,
  });
  const user = await reqBody.save();
  const token = await reqBody.AuthUser();
  sendMail(email, "Thanks For Joining !", "Welcome Champ!");
  res.status(200).json({ token: token, _id: user._id });
});

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
