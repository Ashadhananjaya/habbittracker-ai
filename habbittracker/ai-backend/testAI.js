import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

async function test() {
  try {
    const response = await fetch(
      "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ inputs: "Hello AI" }),
      }
    );

    const text = await response.text(); // read as text first
    try {
      const json = JSON.parse(text); // parse as JSON
      console.log("Response JSON:", json);
    } catch {
      console.log("Response is not valid JSON:", text);
    }
  } catch (err) {
    console.error("Fetch error:", err.message);
  }
}

test();
