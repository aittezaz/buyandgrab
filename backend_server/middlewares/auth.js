import JWT from 'jsonwebtoken'
import userModel from '../modals/Usermodel.js'

export const isAuthToken = async(req, res, next) => {
  const reqToken = req.headers.jwt_token
  // return
  if(!reqToken) return res.status(401).json('Unauthorize user')
    try {
        const verfiyUser = JWT.verify(reqToken , "mysuperSecret")
        const user = await userModel.findById(verfiyUser._id)
        req.user = user;
          next()
          
    } catch (error) {
      console.log(error)
      
      res.status(401).json('Token not valid !')
    }
  }

  export const checkIsAdmin = async(req, res, next) => {
    const reqToken = req.headers.jwt_token
    console.log({reqToken})
    if(!reqToken) return res.status(401).json('Unauthorize user')
      try {
          const verfiyUser = JWT.verify(reqToken , "mysuperSecret")
        const userFound = await userModel.findOne({_id : verfiyUser._id , "tokens.token" : reqToken})

          if(!userFound.isAdmin){
                return res.status(400).send('User not Authenticated !')
          
                }
          req.user = userFound;
            next()
            
      } catch (error) {
        console.log(error)
        
        res.status(401).json('Token not valid !')
      }
    }
  
  

  // export const userVerified  = async(req ,res , next)=>{
  //   try {
  //     const reqToken  = req.cookies.jwt_token
  //     const verify_user = JWT.verify(reqToken , 'mysuperSecret')
  //     const userFound = await userModel.findOne({_id : verify_user._id , "tokens.token" : reqToken})
  //     if(!userFound){
  //       return res.status(400).send('User not Authenticated !')
  //     }
  //     req.user =  userFound
  //     next()
     
     
  //   } catch (error) {
  //     console.log(error)
  //     return res.status(400).send('User not Authenticated !')
      
  //   }
  // }



  // export const checkIsAdmin  = async(req ,res , next)=>{
  //   try {
  //     const reqToken  = req.cookies.jwt_token
  //     const verify_user = JWT.verify(reqToken , 'mysuperSecret')
  //     const userFound = await userModel.findOne({_id : verify_user._id , "tokens.token" : reqToken})
  //     if(!userFound.isAdmin){
  //     return res.status(400).send('User not Authenticated !')

  //     }
  //     req.user =  userFound
  //     next()
  //   } catch (error) {
  //     console.log(error)
  //      res.status(400).send('User not Authenticated !')
      
  //   }
  // }