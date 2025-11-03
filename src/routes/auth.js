const express = require("express");
const authRouter = express.Router();
const { validateSignUpData } = require("../utils/validation");
const User = require("../models/user");
const bcrypt = require("bcrypt");

// signup router--
authRouter.post("/signup", async (req, res) => {
  try {
    // validation of the data----
    validateSignUpData(req);

    const { firstName, lastName, emailId, password } = req.body;
    // Encrypt the password---

    const passwordHash = await bcrypt.hash(password, 10);
    console.log(passwordHash);

    console.log(req.body);
    // const userObj = {
    //   firstName: "Ashu",
    //   lastName: "singh",
    //   email: "ashu@1234",
    //   password: "ashu123456",
    //   number: "123456789"
    // }

    // creating a new instance of a user mode---
    const user = new User({
      firstName,
      lastName,
      emailId,
      password: passwordHash,
    });
    await user.save(); //this function retun a promise
    res.send("data is saved into database");
  } catch (err) {
    res.status(400).send("Error : " + err.message);
  }
});

// login router--
authRouter.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;
    const user = await User.findOne({ emailId: emailId });
    if (!user) {
      throw new Error("Invalid credentials");
    }
    const isPasswordValid = await user.validatePassword(password);
    if (isPasswordValid) {
      // create a jwt token
      const token = await user.getJWT();
      console.log(token);

      // Add the token to cookie and send response back to the user
      res.cookie("token", token);
      res.send("Login successfully");
    } else {
      throw new Error("Invalid credentials");
    }
  } catch (err) {
    res.status(400).send("Error:" + err.message);
  }
});

authRouter.post("/logout", async (req,res)=>{
  res.cookie("token",null,{
    expires: new Date(Date.now())
  });
  res.send("logout successfully");
})


module.exports = authRouter;