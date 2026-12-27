import askAi from "./src/config/llm.js"


const prompt = "What is Gen ai in 50 words"

const response = await askAi(prompt)

console.log(response.text);
