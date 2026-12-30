import { PineconeEmbeddings } from '@langchain/pinecone';
import { Pinecone } from '@pinecone-database/pinecone';


export const embedding = PineconeEmbeddings({
    model:"multilingual-e5-large"
})

const pc = new Pinecone({
    apiKey:process.env.PINCONE_API_KEY
}); // reads PINECONE_API_KEY

export const PineconeIndex = pc.Index("company-policy");

export const nameSpace = "NovaByte-policy";

export const getVectorEmbedding = () => {
    Pinecone.fromExistingIndex(embedding, {PineconeIndex, nameSpace})
}
