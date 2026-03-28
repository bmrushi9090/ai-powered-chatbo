import { useState, useRef, useEffect } from "react";
import {
    Box,
    Button,
    CircularProgress,
    Container,
    Paper,
    TextField,
    Typography,
} from "@mui/material";
import { sendMessage } from "../Services/entity";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

type Message = {
    text: string;
    sender: "user" | "bot";
};

const ChatPage = () => {
    const [message, setMessage] = useState<string>("");
    const [chat, setChat] = useState<Message[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const bottomRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [chat]);


    const handleSend = async (): Promise<void> => {
        if (!message.trim()) return;

        setChat((prev) => [...prev, { text: message, sender: "user" }]);
        setLoading(true);

        try {
            const data: { reply: string } = await sendMessage(message);

            setChat((prev) => [
                ...prev,
                { text: data.reply, sender: "bot" },
            ]);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }

        setMessage("");
    };

    return (
        <Box sx={{ height: "100vh", display: "flex", flexDirection: "column" }}>

            {/* Header */}
            <Box sx={{ textAlign: "center", p: 2 }}>
                <Typography variant="h5">BM's Chatbot</Typography>
            </Box>

            {/* Chat Container */}
            <Container
                maxWidth="md"
                sx={{
                    height: "70vh",
                    overflowY: "auto",
                    p: 2,
                    bgcolor: "white",
                    borderRadius: 2,
                    boxShadow: 2,
                    border: "2px solid #ccc",
                }}
            >
                {chat.map((msg, index) => (
                    <Box
                        key={index}
                        sx={{
                            display: "flex",
                            justifyContent:
                                msg.sender === "user" ? "flex-end" : "flex-start",
                            mb: 1,
                        }}
                    >
                        <Paper
                            sx={{
                                p: 1.5,
                                maxWidth: "70%",
                                bgcolor:
                                    msg.sender === "user" ? "primary.main" : "grey.300",
                                color: msg.sender === "user" ? "white" : "black",
                                borderRadius: 2,
                            }}
                        >
                            {msg.sender === "bot" ? (
                                <ReactMarkdown
                                    components={{
                                        // Paragraph styling
                                        p: ({ children }) => (
                                            <Typography sx={{ mb: 1 }}>
                                                {children}
                                            </Typography>
                                        ),

                                        // List styling
                                        li: ({ children }) => (
                                            <li style={{ marginBottom: "4px" }}>
                                                {children}
                                            </li>
                                        ),

                                        // Code block + syntax highlight
                                        // code({ inline, className, children, ...props }) {
                                        //     return !inline ? (
                                        //         <SyntaxHighlighter
                                        //             language="javascript"
                                        //             PreTag="div"
                                        //         >
                                        //             {String(children).replace(/\n$/, "")}
                                        //         </SyntaxHighlighter>
                                        //     ) : (
                                        //         <code {...props}>{children}</code>
                                        //     );
                                        // },

                                        code(props) {
                                            const { className, children } = props;
                                            const isBlock = /language-(\w+)/.test(className || "");

                                            return isBlock ? (
                                                <SyntaxHighlighter PreTag="div">
                                                    {String(children)}
                                                </SyntaxHighlighter>
                                            ) : (
                                                <code>{children}</code>
                                            );
                                        }
                                    }}
                                >
                                    {msg.text}
                                </ReactMarkdown>
                            ) : (
                                msg.text
                            )}
                        </Paper>
                    </Box>
                ))
                }

                {/* Loader */}
                {
                    loading && (
                        <Box sx={{ display: "flex", justifyContent: "flex-start", mb: 1 }}>
                            <CircularProgress size={16} />
                        </Box>
                    )
                }
                <Box ref={bottomRef} />
            </Container >

            {/* Input Section */}
            < Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    p: 2,
                    gap: 2,
                }}
            >
                <TextField
                    fullWidth
                    size="small"
                    label="Type your prompt..."
                    value={message}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMessage(e.target.value)}
                    onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => e.key === "Enter" && handleSend()}
                    sx={{ maxWidth: "600px" }}
                />
                <Button
                    variant="contained"
                    onClick={handleSend}
                    sx={{
                        bgcolor: "orange",
                        color: "black",
                        px: 3,
                        "&:hover": { bgcolor: "darkorange" },
                    }}
                >
                    Send
                </Button>
            </Box >
            s        </Box >
    );
};

export default ChatPage;