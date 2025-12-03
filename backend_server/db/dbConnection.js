import mongoose from "mongoose";

const DBConnection = () => {
  //localhost:27017
  mongodb: mongoose
    .connect(
      "mongodb+srv://asimshah8110:xtpz9rXi6f1DGkDM@testing.qhusm.mongodb.net/dcodax_hoheal",
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }
    )
    .then(() => {
      console.log("DB Connected !");
    })
    .catch((e) => {
      console.log(e);
    });
};
DBConnection();

export default DBConnection;
