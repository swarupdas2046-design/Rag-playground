// import "dotenv/config"
import { ChatGroq } from "@langchain/groq"

const llm = new ChatGroq ({
    model : "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY,
});

const askAi = async(prompt)=>{
    const response = await llm.invoke(prompt)
    return response
}

export default askAi