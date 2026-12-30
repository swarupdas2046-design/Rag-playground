import "dotenv/config"
import askAi from "./src/config/llm.js"


const prompt = "How many unused leaves NovaByte employees have in carry forward."

const response = await askAi(prompt)

console.log(response.text);
