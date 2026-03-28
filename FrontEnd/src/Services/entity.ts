export const API_URL = "http://localhost:9000";
import axios from "axios";

export const sendMessage = async (message: string) => {
    const response = await axios.post(`${API_URL}/chat`, {
        message,
    });

    return response.data;
};