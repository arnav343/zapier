import express from "express"

const app = express();

//https://hooks.zapier.com/hooks/catch/17043103/22b8496/
//password logic hona chaiyeh valid user h no random person is hitting this url

app.post("/hooks/catch/:userId/:zapId", (req, res) => {
    const userId = req.params.userId;
    const zapId = req.params.zapId;

    //store in db a new trigger

    //push it on ta a queue (kafka/redis)

})