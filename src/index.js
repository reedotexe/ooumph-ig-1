import dotenv from "dotenv";

dotenv.config(
    { path: ".env" }
);

const PORT = process.env.PORT || 3000;
console.log(PORT);

app.get('/webhooks/instagram', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  
  if (mode === 'subscribe' && token === 'mySecretVerifyToken123') {
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
