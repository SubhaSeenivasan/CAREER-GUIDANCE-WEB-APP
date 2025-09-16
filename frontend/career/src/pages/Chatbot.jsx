import { useState, useEffect, useRef } from "react";
import { Button, Form, Container, Card, Spinner, Image } from "react-bootstrap";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import chatbotIcon from "../assets/chatbot-icon.jpeg";
import aiBackground from "../assets/ai.jpeg";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // ✅ Import for navigation
const Chatbot = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const navigate = useNavigate(); // ✅ Initialize navigate
  
    const username = localStorage.getItem("user") || "User";
    const userId = localStorage.getItem("userId") || "default";
  
    useEffect(() => {
      const fetchChatHistory = async () => {
        try {
          const response = await axios.get(`http://localhost:5000/api/chat/history/${userId}`);
          const previousMessages = response.data.messages.map(msg => ({
            sender: msg.sender === "bot" ? "bot" : "user",
            text: msg.message
          }));
  
          if (previousMessages.length > 0) {
            setMessages(previousMessages);
          } else {
            setMessages([
              { sender: "AI", text: `Welcome, ${username}! Let's begin your career guidance.` }
            ]);
          }
        } catch (error) {
          console.error("Error loading chat history", error);
          setMessages([
            { sender: "AI", text: `Welcome, ${username}! Let's begin your career guidance.` }
          ]);
        }
      };
  
      fetchChatHistory();
    }, [userId]);
  
    const handleSend = async () => {
      if (!input.trim()) return;
  
      const newMessage = { sender: "user", text: input };
      setMessages((prevMessages) => [...prevMessages, newMessage]);
      setInput("");
      setIsTyping(true);
  
      try {
        // Update the API route to match the backend
        const response = await axios.post("http://localhost:5000/api/chat", {
          userId,
          message: input,
        });
  
        const botReply = {
          sender: "AI",
          text: response.data.reply,
        };
  
        setMessages((prevMessages) => [...prevMessages, botReply]);
      } catch (error) {
        console.error("Error sending message:", error);
        setMessages((prevMessages) => [
          ...prevMessages,
          { sender: "AI", text: "Oops! Something went wrong. Try again later." },
        ]);
      } finally {
        setIsTyping(false);
      }
    };
  
    const handleLogout = () => {
      localStorage.clear(); // ✅ Clear local storage
      navigate("/"); // ✅ Redirect to home page
    };
  
    useEffect(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);
  
    const renderTextWithLinks = (text) => {
      const parts = text.split(/(https?:\/\/[^\s()<>]+(?:\([\w\d]+\)|([^[:punct:]\s]|\/)))/g);
  
      return parts.map((part, index) =>
        part.match(/^https?:\/\/[^\s]+$/) ? (
          <a
            key={index}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "blue", textDecoration: "underline" }}
          >
            {part}
          </a>
        ) : (
          <span key={index}>{part}</span>
        )
      );
    };

    return (
        <Container
            fluid
            className="d-flex justify-content-center align-items-center"
            style={{
                backgroundImage: `url(${aiBackground})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                height: "100vh",
                width: "100vw",
                position: "fixed",
                top: 0,
                left: 0,
                padding: "1rem",
            }}
        >
            <Card
                className="p-3 rounded-4"
                style={{
                    width: "100%",
                    maxWidth: "520px",
                    background: "rgba(255, 255, 255, 0.15)",
                    border: "1.5px solid rgba(255, 255, 255, 0.5)",
                    boxShadow: "0 8px 32px rgba(31, 38, 135, 0.2)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(8px)",
                }}
            >
                <Card.Header
                    className="text-center py-3 d-flex align-items-center justify-content-between gap-3 rounded-top-4"
                    style={{
                        background: "rgba(255, 193, 7, 0.85)",
                        borderBottom: "1px solid rgba(255,255,255,0.3)",
                    }}
                >
                    <div className="d-flex align-items-center gap-3">
                        <Image
                            src={chatbotIcon}
                            alt="Chatbot Icon"
                            roundedCircle
                            style={{
                                width: "60px",
                                height: "60px",
                                border: "2px solid white",
                                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
                            }}
                        />
                        <h5 className="mb-0 fw-bold text-dark">SSS Guidance Chatbot</h5>
                    </div>
                    <Button
                        variant="outline-dark"
                        size="sm"
                        onClick={handleLogout}
                        style={{ borderRadius: "50px", fontWeight: "bold" }}
                    >
                        Logout
                    </Button>
                </Card.Header>

                <Card.Body
                    style={{
                        height: "400px",
                        overflowY: "auto",
                        padding: "1rem",
                        background: "transparent",
                        borderBottom: "1px solid rgba(255,255,255,0.3)",
                    }}
                >
                    {messages.map((msg, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className={`d-flex ${msg.sender === "user" ? "justify-content-end" : "justify-content-start"} mb-2`}
                        >
                            <span
                                style={{
                                    maxWidth: "75%",
                                    wordBreak: "break-word",
                                    fontSize: "1rem",
                                    borderRadius: "20px",
                                    padding: "10px 16px",
                                    background: msg.sender === "user"
                                        ? "rgba(255, 255, 255, 0.87)"
                                        : "rgba(255, 193, 7, 0.85)",
                                    color: "black",
                                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                                }}
                            >
                                {renderTextWithLinks(msg.text)}
                            </span>
                        </motion.div>
                    ))}

                    {isTyping && (
                        <motion.div
                            className="text-muted text-center"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <Spinner animation="grow" size="sm" className="me-1" />
                            Typing...
                        </motion.div>
                    )}
                    <div ref={messagesEndRef} />
                </Card.Body>

                <Card.Footer
                    className="d-flex align-items-center gap-2 rounded-bottom-4"
                    style={{
                        background: "rgba(255, 193, 7, 0.85)",
                        borderTop: "1px solid rgba(255,255,255,0.3)",
                        backdropFilter: "blur(6px)",
                    }}
                >
                    <Form.Control
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        placeholder="Ask me anything about your career..."
                        className="shadow-sm"
                        style={{
                            borderRadius: "25px",
                            flex: 1,
                            padding: "0.75rem 1.2rem",
                            border: "1px solid rgba(255, 255, 255, 0.3)",
                            background: "rgba(255, 255, 255, 0.7)",
                        }}
                    />
                    <Button
                        onClick={handleSend}
                        className="shadow-sm d-flex align-items-center justify-content-center"
                        style={{
                            background: "linear-gradient(135deg,rgb(248, 243, 227),rgb(248, 247, 245))",
                            border: "none",
                            borderRadius: "50%",
                            padding: "12px",
                            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
                        }}
                    >
                        <Send size={25} color="#212529" />
                    </Button>
                </Card.Footer>
            </Card>
        </Container>
    );
};

export default Chatbot;