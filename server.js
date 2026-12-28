import askAi from "./src/config/llm.js"


const prompt = "what is the definition of Real Friends"

const response = await askAi(prompt)

console.log(response.text);
