
const { SendEmailCommand } = require("@aws-sdk/client-sesv2");
const sesClient = require("../config/sesClient");

const sendEmail = async (to, subject, html) => {

    try {

        const command = new SendEmailCommand({

            FromEmailAddress: process.env.SES_FROM_EMAIL,

            Destination: {
                ToAddresses: [to]
            },

            Content: {
                Simple: {
                    Subject: {
                        Data: subject,
                        Charset: "UTF-8"
                    },

                    Body: {
                        Html: {
                            Data: html,
                            Charset: "UTF-8"
                        }
                    }
                }
            }

        });

        const response = await sesClient.send(command);

        console.log("Email accepted by SES:", response.MessageId);

        return response;

    }
    catch (err) {

        console.error("Email sending failed:", err.message);

        throw err;

    }

};

module.exports = sendEmail;