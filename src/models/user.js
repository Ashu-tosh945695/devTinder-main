
const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minLength: 4,
      maxLength: 10,
    },
    lastName: {
      type: String,
      required: true,
      minLength: 4,
      maxLength: 10,
    },
    emailId: {
      type: String,
      isLowercase: true,
      required: true,
      unique: true,
      trim: true,
      validate(value){
        if(!validator.isEmail(value)){
          throw new Error("invalid email address: " +value);
        }
      }
    },
    password: {
      type: String,
      required: true,
    },
    age: {
      type: Number,
       
    },
    gender: {
      type: String,
      enum: {
        values: ["male","female","other"],
        message: `{VALUE} is not a valid gender type`
      },
      // validate(value) {
      //   if (!["male", "female", "other"].includes(value)) {
      //     throw new Error("Greater data is not value");
      //   }
      // },
    },
    about: {
      type: String,
      default: "This is default value",
    },
    skills: {
      type: [String],
    },
  },
  {
    timestamps: true,
  }
);


userSchema.methods.getJWT = async function () {
  const user = this;

  const token = await jwt.sign({_id: user._id},"DEV@TINDER$798",{
      expiresIn:"1d",
});
return token;
};

userSchema.methods.validatePassword = async function (passwordInputByUser){
  const user = this;
  const passwordHash = user.password;

  const isPasswordValid = await bcrypt.compare(passwordInputByUser,passwordHash);
  return isPasswordValid;
}

const User = mongoose.model("User", userSchema);
module.exports = User;


