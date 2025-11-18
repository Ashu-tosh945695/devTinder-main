const express = require("express");
const connectDB = require("./config/database");
const app = express(); //calling a express func tion
const cookieParser = require("cookie-parser");


// by using api insert new data into databse
app.use(express.json());
app.use(cookieParser());

// import the routes-----

const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/requests");
const userRouter = require("./routes/user");

app.use("/", authRouter);
app.use("/",profileRouter);
app.use("/",requestRouter);
app.use("/" , userRouter);
// app.post("/signup",async (req,res)=>{
// try{


//   // validation of the data----
//    validateSignUpData(req);

//    const {firstName,lastName,emailId, password} = req.body;
//    // Encrypt the password---

//    const passwordHash = await bcrypt.hash(password,10);
//    console.log(passwordHash);

//   console.log(req.body);
//   // const userObj = {
//   //   firstName: "Ashu",
//   //   lastName: "singh",
//   //   email: "ashu@1234",
//   //   password: "ashu123456",
//   //   number: "123456789"
//   // }

//   // creating a new instance of a user mode---
//   const user = new User({
//     firstName,
//     lastName,
//     emailId,
//     password: passwordHash,
//   });
//   await user.save(); //this function retun a promise
//   res.send("data is saved into database");
// }catch(err){
//   res.status(400).send("Error : "+ err.message);
// }
// });

// login api ------

// app.post("/login", async (req,res) =>{
//   try{
//   const {emailId,password} = req.body;
//   const user = await User.findOne({emailId: emailId});
//   if(!user){
//     throw new Error("Invalid credentials")
//   }
//   const isPasswordValid = await user.validatePassword(password);
//   if(isPasswordValid){

//     // create a jwt token
//      const token = await user.getJWT();
//     console.log(token)

//     // Add the token to cookie and send response back to the user
//     res.cookie("token",token);
//     res.send("Login successfully");
//   }else{
//     throw new Error("Invalid credentials");
//   }
// }catch(err){
//   res.status(400).send("Error:" +err.message)
// }
// });
// how do you find one user from the database------

// app.get("/profile",userAuth, async (req,res)=>{
//   const cookies = req.cookies;
//   try{

//   const {token} = cookies;
//   if(!token){
//     throw new Error("invalid token")
//   }

//   // validate by token----

//   const decodedMessage = await jwt.verify(token, "DEV@TINDER$798");
//   console.log(decodedMessage);
//   const {_id} = decodedMessage;
//   console.log("Logged in user is " + _id)

//   const user = req.user;
//   if(!user){
//     throw new Error("user not found")
//   }
//   res.send(user)
//   }
//   catch(err){
//     res.status(400).send("Error: "+ err.messsage)
//   }
// })

// app.post("/sendConnectionRequest", userAuth, async(req,res)=>{
//   const user = req.user;
//   console.log("sending a connection request");
//   res.send(user.firstName+"sent the connection request")
// })
// app.get("/user", async (req,res) =>{
//   const userEmail = req.body.emailId;
//     try {
//        const users = await User.find({ emailId: userEmail });
//       // const users = await User.findOne({ emailId: userEmail });
//       if (users.length === 0) {
//         res.status(404).send("user not found");
//       } else {
//         res.send(users);
//       }
//     } catch (err) {
//       res.status(400).send("something went wrong");
//     }
 

// });

// feed API get /feed all the users from the databse 
// app.get("/feed",async(req,res)=>{
//   try {
//     const users = await User.find({});
//     res.send(users);
//   } catch (err) {
//     res.status(400).send("something went wrong");
//   }
  

// })


//  how to delete the data from the database---
//delete the user from the database

// app.delete("/user",async(req,res) =>{
//   const userId = req.body.userId;
//   try{
//     const user = await User.findByIdAndDelete(userId);
//     res.send("deleted successfully")
//   }catch (err) {
//       res.status(400).send("something went wrong");
//   }
// })

//updat the data of the user into database

// app.patch("/user" , async (req,res) =>{
//   const userId = req.body.userId;
//   const data = req.body;

//   try{

//     const ALLOWED_UPDATES = ["firstName","photourl", "about", "gender", "age", "skills"];
//     const isUpdateAllowed = Object.keys(data).every((k) =>ALLOWED_UPDATES.includes(k));
//     console.log(isUpdateAllowed)
//     if(!isUpdateAllowed){
//       throw new Error("Update not allowed");
//     }
//     await User.findByIdAndUpdate({_id: userId}, data,{
//       runValidators:true,
//     });
//     res.send("data update successfully")
//   }catch(err){
//     res.status(400).send("something went wrong"+err);
//   }
// })





// how to connect to the database like mongoose-----

connectDB()
  .then(() => {
    console.log("databse is created");
    app.listen(7777, () => {
      console.log("server is loading");
    });
  })
  .catch((err) => {
    console.error("databse is not connected",err);
  });

console.log("page load");










// app.use method use for authentication

// app.use("/", (req, res) => {
//   res.send("world");
// });

// app.use("/hello",(req,res)=>{
//     res.send("namaste dsa");
// })

// app.use("/home", (req,res)=>{
//     res.send("server is crashed");
// })

// app.get("/abc", (req,res) =>{
//     console.log(req.query);
//     console.log(request.params)
//     res.send({firstName: "Ashutosh",id:1234, city:"gzb"});
// })
// app.post("/about", (req,res) => {
//   res.send("this is a post call");
// });

// app.use("/about",(req,res)=>{
//     res.send("this is a new")
// })


// get method use for routing
// app.get("/", (req, res) => {
//   res.send("Home Page");
// });
// app.get("/about", (req, res) => {
//   res.send("About Page");
// });


// handle multiple route handler inside the app.use method----

// app.get(
//   "/user",
//   (req, res, next) => {
//     console.log("handler route 1");
//     // res.send("successful request 1");
//     next();
//   },
//   (req, res, next) => {
//     console.log("route handler 2");
//     // res.send("successful request 2");
//     next();
//   },
//   (req, res, next) => {
//     console.log("route handler 3");
//     // res.send("successful requset 3");
//     next();
//   },
//   (req, res, next) => {
//     console.log("route handler 4");
//     // res.send("successful requset 4");
//     next();
//   }
// );


// Middleware handling request------
// GET /users => middleware chain => request handler

// app.use("/", (req,res,next) =>{
     
//     next(); //given us to express js
// });

// app.get("/user",(req,res,next)=>{
//     console.log("handler user route");
//     next();
// },
// (req,res,next)=>{
//     res.send("response successful")
// },
// (req,res,next)=>{
//     res.send("response successful 2");
// }
// );


// This is a Middlewares-------  how its work----
// const {
//   userAuthentication,
//   userGetAllData,
//   userDeleteAllData,
// } = require("./middleware/auth");

//  app.use("/admin", userGetAllData,userDeleteAllData);

// app.use("/admin",(req,res,next)=>{
//     console.log("use function call")
    // res.send("use successful")
//     next()
// })

// app.post ("/user/login",(req,res) =>{
//     res.send("user is successful")
// })
// app.get("/user/login", userAuthentication,(req,res)=>{
     //    res.send("user login successfully");
         // next();

// })
// app.get("/admin/getAllData",userGetAllData, (req,res) =>{
        // res.send("sent all the data")
// });
// app.delete("/admin/delete", userDeleteAllData,(req,res) =>{
//        res.send("delete all the data");
// });

// app.get("/admin/getDeleteData",(req,res)=>{
//     const Token = "authorizedd";
//     const authorizedUser = Token === "authorized";
//     if (!authorizedUser){
//         res.status(500).send("something went wrong");
//     } 
//     else{
//         res.send("delete all data ");
//     }
// })





// how to connect to the database like mongoose-----










