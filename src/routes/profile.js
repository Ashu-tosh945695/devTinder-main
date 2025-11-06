const express = require("express");
const profileRouter = express.Router();
const {userAuth} = require("../middleware/auth");
const {validateEditProfileData} = require('../utils/validation');

profileRouter.get("/profile/view", userAuth, async (req, res) => {

  const cookies = req.cookies;
  try {
    // const { token } = cookies;
    // if (!token) {
    //   throw new Error("invalid token");
    // }

    // // validate by token----

    // const decodedMessage = await jwt.verify(token, "DEV@TINDER$798");
    // console.log(decodedMessage);
    // const { _id } = decodedMessage;
    // console.log("Logged in user is " + _id);

    const user = req.user;
    if (!user) {
      throw new Error("user not found");
    }
    res.send(user);
  } catch (err) {
    res.status(400).send("Error: " + err.messsage);
  }
});

profileRouter.patch("/profile/edit", userAuth,async (req,res) =>{
  try{
    if(!validateEditProfileData(req)){
      throw new Error("invalid edit request")
    };
    const loggedInUser = req.user;
    console.log(loggedInUser);

    Object.keys(req.body).forEach((key) => (loggedInUser[key] = req.body[key]));
    await loggedInUser.save();
    console.log(loggedInUser);
    res.json({ message:`${loggedInUser.firstName}, your profile update successfully`,data: loggedInUser,});

  }
  catch(err){
    res.status(400).send("Error: "+ err.message)
  }
})

module.exports = profileRouter;