const express = require("express");
const cors = require("cors");
const path = require('path');

const { resetDatabase, createElement, getAllElements, getElementById, updateElement, deleteElement } = require("@sorin9125/utils-ac");
const { database, Feedbackmodel} = require("./config");
const { create } = require("domain");
const app = express();
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: "http://127.0.0.1:5500",
    credentials: true,
    allowedHeaders: [
        "Content-Type",
        "Authorization",
        "Access-Control-Allow-Methods",
        "Access-Control-Request-Headers",
        "Access-Control-Allow-Origin"
    ],
    methods: [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE",
    ]
})
);

app.get("/", async(req, res) =>
{
    await resetDatabase(Feedbackmodel);
    res.status(200).send(`Asta trebuie sa vezi in browser`);
});

app.post("/feedback", async (req, res) =>
{
    const path = require('path');
    let date=(req.body);
    let regex1 = /^[a-zA-Z\s\u0102\u0103\u00C2\u00E2\u00CE\u00EE\u0218\u0219\u021A\u021B\-]{2,}$/
    let regex2 = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(date.prenume && date.nume && date.email)
        if (regex1.test(date.nume) && regex1.test(date.prenume) && regex2.test(date.email))
            await createElement(Feedbackmodel, date);
        else return res.status(201).sendFile(path.join(__dirname, 'public', 'eroare.html'));
    else return res.status(201).sendFile(path.join(__dirname, 'public', 'eroare.html'));
    return res.status(201).sendFile(path.join(__dirname, 'public', 'succes.html'));
});

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
})