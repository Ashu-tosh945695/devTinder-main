const jwt = require("jsonwebtoken");
const User = require("../models/user")

const userAuth = async (req, res, next)=>{
  
  try{
    const {token} = req.cookies;
    if(!token){
      throw new Error("Token is not valid")
    };
    const decodeObj = await jwt.verify(token,"DEV@TINDER$798");
    const{_id}= decodeObj;
    const user = await User.findById(_id);
    if(!user){
      throw new Error("user not found")
    }
    req.user = user;
    next();

  }catch(err){
    res.status(400).send("ERROR:" +err.message)
  }

}
// const userAuthentication = (req,res,next)=>{
//     const Token = "Ashu";
//     const authorized = Token === "Ashu";
//     if(authorized ){
//         res.send("this ia a authorized user");
//     }else{
//         res.status(500).send("something went wrong please try again");
//     };
// };

// const userGetAllData = (req,res,next )=>{
//     const Token = "singhh";
//     const userAuthorized = Token === "singh";
//     if(userAuthorized){
//         res.send("user is authorized, 1 send all the data");
//     }else{
//         //res.status(500).send("something went wrong")
//         next();
//     }
// }
// const userDeleteAllData = (req, res, next) => {
//   const Token = "xyz";
//   const userAuthorized = Token === "xyz";
//   if (userAuthorized) {
//     res.send("user is authorized, delete all the data");
//   } else {
//     res.status(500).send("something went wrong");
//   }
// };

module.exports = {
  userAuth,
  // userAuthentication,
  // userGetAllData,
  // userDeleteAllData,
};