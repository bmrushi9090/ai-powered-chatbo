import express from "express"
import cors from "cors"
import OpenAI from "openai";
import { ChatOpenAI } from "@langchain/openai";
import { BufferMemory } from "langchain/memory";
import { ConversationChain } from "langchain/chains";

const app = express()
export const openAIKey = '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'

app.use(cors())
app.use(express.json())

// const openai = new OpenAI({
//     apiKey: openAIKey
// });

const model = new ChatOpenAI({
    model: "gpt-4.1-mini",
    apiKey: openAIKey,
});

const memory = new BufferMemory();
const chain = new ConversationChain({
    llm: model,
    memory: memory,
});

app.get('/', (req, res) => {
    res.send('Backend is running...')
})

// For simple Chat Response without Memory

// app.post("/chat", async (req, res) => {
//     try {
//         const { message } = req.body;

//         const response = await openai.chat.completions.create({
//             model: "gpt-4.1-mini",
//             messages: [
//                 { role: "system", content: "You are a helpful chatbot." },
//                 { role: "user", content: message },
//             ],
//         });

//         res.json({
//             reply: response.choices[0].message.content,
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ error: "Something went wrong" });
//     }
// });


// For Buffer Memory and Conversation Chain
app.post("/chat", async (req, res) => {
    try {
        const { message } = req.body;

        const response = await chain.call({ 
            input: message,
        });

        res.json({
            reply: response.response,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Something went wrong" });
    }
});

app.listen(9000, () => {
    console.log("Server is running on port 9000")
})
