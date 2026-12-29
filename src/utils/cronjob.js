const cron = require("node-cron");
const { subDays, startOfDay, endOfDay, yearsToDays } = require("date-fns")
const ConnectionRequestModel = require("../models/connectionRequest");
const sendEmail = require("./sendEmail");


cron.schedule('0 8 * * *', async () => {
  try {

    const yesterday = subDays(new Date(), 1);

    const yesterdayStart = startOfDay(yesterday)
    const yesterdayEnd = endOfDay(yesterday)

    const pendingConnectionRequest = await ConnectionRequestModel.find({
        status : "interested",
        createdAt : {
            $gte : yesterdayStart,
            $lt : yesterdayEnd
        }
    }).populate("fromUserId toUserId")

    const listOfEmails = [
      ...new Set(pendingConnectionRequest.map((req) => req.toUserId.emailId)),
    ];


    for(const email of listOfEmails){
        try {
            const res = await sendEmail.run(
                "New Friend Requests pending for " + email,
                "Ther eare so many frined reuests pending, please login to DevTinder.in and accept or reject the reqyests."
            )
            console.log(res)
        }
        catch(err) {
            console.log(err)
        }
    }
  }
  catch(err){
    console.log(err)
  }
});

