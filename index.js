import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const GREEN_URL = "https://api.green-api.com";
const ID = "ТВОЙ_ID";
const TOKEN = "ТВОЙ_TOKEN";

app.post("/webhook", async (req, res) => {
  const text = req.body.messageData?.textMessageData?.textMessage;
  const chatId = req.body.senderData?.chatId;

  if (!text) return res.sendStatus(200);

  const reply = "Принял, напишите подробнее что нужно";

  await fetch(`${GREEN_URL}/waInstance${ID}/sendMessage/${TOKEN}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chatId: chatId,
      message: reply
    })
  });

  res.sendStatus(200);
});

app.listen(3000);
