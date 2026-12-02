
const mongoose = require("mongoose")


const sendConnectionRequest = new mongoose.Schema({
    fromUserId : {
        type : mongoose.Schema.Types.ObjectId,
        required : true
    },
    toUserId : {
        type : mongoose.Schema.Types.ObjectId,
        required : true
    },
    status : {
        type : String,
        required : true,
        enum: {
        values: ['interested', 'ignored', 'accepted', 'rejected'],
        message: '{VALUE} is not supported'
       }
    }
},
{timestamps : true}
)

sendConnectionRequest.index({ fromUserId: 1, toUserId: 1 });

sendConnectionRequest.pre("save", function() {
    const checkingSameUser = this;

    if(checkingSameUser.fromUserId.equals(checkingSameUser.toUserId)) {
        throw new Error("Cannot send connection request to same yourself")
    }
    next();
})

const ConnectionRequestModel = new mongoose.model("ConnectionRequest", sendConnectionRequest)

module.exports = ConnectionRequestModel

