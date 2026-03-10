import sendMail from "./utils/mailer";
import { createConsumer, createKafkaClient } from "@repo/kafka";

const kafka = createKafkaClient("email-service");
const consumer = createConsumer(kafka, "email-service");

const start = async () => {
  try {
    await consumer.connect();
    await consumer.subscribe([
      {
        topicName: "agencyadmin.created",
        topicHandler: async (message) => {
          const { email, password, tenantId } = message.value;

          const recipient = "habibawel802@gmail.com";
          const effectivePassword = temporaryPassword || password;

          if (tenantId && effectivePassword) {
            const res = await sendMail({
              email: recipient,
              subject: "Welcome to Inter Agency Case Management System",
              text: `Your tenant ID is: ${tenantId}\nYour temporary password is: ${effectivePassword}`,
            });

            const emailId =
              (typeof res?.messageId === "string" && res.messageId) ||
              "dev-message-id";

            try {
              await kafkaProducer.send({
                topic: "email-successful",
                messages: [
                  {
                    value: JSON.stringify({
                      userId: userId ?? null,
                      tenantId,
                      emailId,
                    }),
                  },
                ],
              });
            } catch (producerError) {
              console.error(
                "Failed to publish email-successful event",
                producerError,
              );
            }
          }
        },
      },
    ]);
  } catch (error) {
    console.log(error);
  }
};

start();
