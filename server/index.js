const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { GoogleGenerativeAI } = require("@google/gV6P8IVMc8enerative-ai");

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

const apiKey = 'demoapikey';
const genAI = new GoogleGenerativeAI(apiKey);

app.post('/api/gen-trip', async (req, res) => {
    try {
        const { prompt } = req.body;
        console.log("Received prompt:", prompt ? prompt.substring(0, 50) + "..." : "Empty prompt");

        if (!prompt) {
            return res.status(400).json({ error: "Prompt is required" });
        }

        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        console.log("Gemini Response generated successfully");
        res.json({ text: text });
    } catch (error) {
        console.error("Error generating content:", error);
        res.status(500).json({ error: error.message || "Internal Server Error" });
    }
});

app.listen(port, () => {
    console.log(`Backend server running at http://localhost:${port}`);
});
