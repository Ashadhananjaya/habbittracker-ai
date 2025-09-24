import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

async function test() {
  const response = await fetch(
    "https://api-inference.huggingface.co/models/distilgpt2",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ inputs: "Hello AI" }),
    }
  );

  const result = await response.json();
  console.log(result);
}

test().catch(console.error);
