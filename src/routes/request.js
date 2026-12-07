const express = require("express")
const {userAuth} = require("../middlewares/auth")
const requestRouter = express.Router()
const User = require("../models/user")
const ConnectionRequest = require("../models/connectionRequest")

requestRouter.post("/request/send/:status/:userId" ,userAuth,async (req,res) => {
    try {
        const toUserId = req.params.userId
        const fromUserId = req.user._id
        const status = req.params.status


        const ALLOWED_REQUEST = ["interested" , "rejected"]
        if(!ALLOWED_REQUEST.includes(status)){
            throw new Error("Invalid status type")
        }

        const touser = await User.findById(toUserId)
        if(!touser){
            throw new Error("User not found")
        }

        const isRequestExists = await ConnectionRequest.findOne(
            {
                $or : [
                    {fromUserId, toUserId},
                    {fromUserId : toUserId, toUserId : fromUserId}
                ]
            }
        )

        if(isRequestExists){
            throw new Error("Connection already Exists")
        }

        
        const connectionRequestData = new ConnectionRequest({
            fromUserId,
            toUserId,
            status
        })

        await connectionRequestData.save()

         res.json({
        message:
          req.user.firstName + " is " + status + " in " + touser.firstName,
        connectionRequestData,
      });
    }
    catch(err) {
        res.status(400).send("ERROR wggEg: " + err.message)
    }
})

requestRouter.post("/request/review/:status/:requestId", userAuth, async (req,res) => {
    try {
        const loggedInUser = req.user
        const {status, requestId} = req.params

        const ALLOWED_STATUS = ["accepted", "rejected"]
        if(!ALLOWED_STATUS.includes(status)){
            throw new Error("Invalid status request")
        }

        const findingConnectionRequest = await ConnectionRequest.findOne({
            _id : requestId,
            toUserId : loggedInUser._id,
            status : "interested"
        })

        if(!findingConnectionRequest){
            throw new Error("Request not found")
        }

        findingConnectionRequest.status = status

        const data = await findingConnectionRequest.save();

        res.status(400).json({
            message : `Connection request ${status} Successfully`,
            data
        })

    }
    catch(err) {
        res.status(400).json("ERROR : " + err.message)
    }
})

module.exports = requestRouter