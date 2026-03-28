import { ChatOpenAI } from "langchain/chat_models/openai";
import { HumanMessage, SystemMessage } from "langchain/schema";

const model = new ChatOpenAI({
    openAIApiKey: openAIKey,
    temperature: 0.7,
    model: "gpt-4.1-mini",
});

export const getChatResponse = async (message) => {
    try {
        const response = await model.invoke([
            new SystemMessage("You are a helpful assistant."),
            new HumanMessage(message),
        ]);

        return response.content;
    } catch (error) {
        console.error(error);
        return "Error from AI";
    }
};