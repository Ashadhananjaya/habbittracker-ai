import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config(); // make sure your .env has HUGGINGFACE_API_KEY

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

app.post("/ask-ai", async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ error: "Prompt is required" });

  try {
    // Hugging Face Inference API
    const response = await axios.post(
      "https://api-inference.huggingface.co/models/distilgpt2", // you can replace gpt2 with any HF model
      { inputs: prompt },
      {
        headers: { Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}` },
      }
    );

    // The model output may be in different formats depending on the model
    const text = response.data?.[0]?.generated_text || response.data?.generated_text || "No response";
    res.json({ reply: text });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: "AI request failed" });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
