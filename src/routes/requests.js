

const express = require("express");
const requestRouter = express.Router();
const { userAuth } = require("../middleware/auth");
const User = require("../models/user");
const ConnectionRequestModel = require("../models/connectionRequest");


// send connection request  api
requestRouter.post(
  "/request/send/:status/:toUserId",
  userAuth,
  async (req, res) => {
    try {
      const fromUserId = req.user._id;
      const toUserId = req.params.toUserId;
      const status = req.params.status;

      const allowedStatus = ["ignored", "interested"];

      // Validate status type
      if (!allowedStatus.includes(status)) {
        return res
          .status(400)
          .json({ message: "Invalid status type: " + status });
      }

      // Check if recipient user exists
      const toUser = await User.findById(toUserId);
      if (!toUser) {
        return res.status(404).json({ message: "User not found" });
      }

      // Check if a connection request already exists (in both directions)
      const existingConnectionRequest = await ConnectionRequestModel.findOne({
        $or: [
          { fromUserId, toUserId },
          { fromUserId: toUserId, toUserId: fromUserId },
        ],
      });

      if (existingConnectionRequest) {
        return res
          .status(400)
          .json({ message: "Connection request already exists" });
      }

      // Create and save new connection request
      const connectionRequest = new ConnectionRequestModel({
        fromUserId,
        toUserId,
        status,
      });

      const data = await connectionRequest.save();

      res.status(200).json({
        message: "Connection request sent successfully",
        data,
      });
    } catch (err) {
      res.status(500).json({ message: "Error: " + err.message });
    }
  }
);


// receive connection request api
requestRouter.post("/requset/review/:status/:requsetId", userAuth,async (req,res) =>{
  try{
  const loggedInUser = req.user;
  const {status, requestId} = req.params;

  const allowedStatus = ["accepted, rejected"];
  if(!allowedStatus.includes(status)){
    return res.status(400).json({message: "Status not allowed"});
  }

  const connectionRequest = await connectionRequest.findOne({
    _id: requestId,
    toUserId: loggedInUser._id,
    status: "interested",

  });

  if(!connectionRequest){
    res.status(400).json({message: "Connection request not found"});
  }

  const data = await connectionRequest.save();

  res.json({message: "Connection request " + status, data})
  // Ashu => Elon
  // loggedInUser => toUserId
  // status = interested
  // requset Id should be valid
  }
  catch(err){
    res.status(400).send("ERRPOR: "+ err.message);
  }
});



module.exports = requestRouter;


// const express = require("express");
// const requestRouter = express.Router();
// const {userAuth} = require("../middleware/auth");
// const  Connection  = require("mongoose");
// const User =  require("../models/user");
// const ConnectionRequestModel = require("../models/connectionRequest");

// requestRouter.post("/request/send/:status/:toUserId", userAuth, async(req,res)=>{
//   try {
//     const fromUserId = req.user._id;
//     const toUserId = req.params.toUserId;
//     const status = req.params.status;

//     const allowedStatus = ["ignored", "interested"];

//     if (!allowedStatus.includes(status)) {
//       return res
//         .status(400)
//         .json({ message: "Invalid status type: " + status });
//     }
//     const toUser = await User.findById(toUserId);
//     if (!toUser) {
//       return res.status(400).json({ message: "User not found" });
//     }

//     const connectionRequest = new ConnectionRequestModel({
//       fromUserId,
//       toUserId,
//       status,
//     });
//     const data = await connectionRequest.save();

//     res.json({
//       message: "connection request sent successfully",
//       data,
//     });
//   } catch (err) {
//     res.status(400).send("ERROR " + err.message);
//   }


//   const existingConnectionRequest = await connectionRequest.findOne({
//       $or: [
//         { fromUserId, toUserId },
//         { fromUserId: toUserId, toUserId: fromUserId },
//       ],
//     });
//     if(existingConnectionRequest){
//       return res.status(400).send({message: "connection request already exists"});
//     }

   
// })

// module.exports = requestRouter;
