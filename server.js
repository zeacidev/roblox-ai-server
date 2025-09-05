import express from "express";
import cors from "cors";
import fetch from "node-fetch"; // Railway will install this automatically

const app = express();
app.use(cors());
app.use(express.json());

const DEEPAI_KEY = process.env.DEEPAI_KEY; // We'll set this in Railway

app.post("/generate", async (req, res) => {
    const prompt = req.body.prompt || "";

    try {
        const response = await fetch("https://api.deepai.org/api/text-generator", {
            method: "POST",
            headers: {
                "Api-Key": f9e55b69-7599-4af2-bc5a-286b3072986d,
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams({ text: prompt })
        });

        const data = await response.json();
        res.json({ text: data.output });
    } catch (err) {
        console.error(err);
        res.status(500).json({ text: "AI request failed." });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
