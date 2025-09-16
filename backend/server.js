const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("./models/User");
const axios = require("axios");
const Chat = require("./models/Chat");

dotenv.config();
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Signup Route
app.post("/api/auth/signup", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    user = new User({ name, email, password: hashedPassword });

    await user.save();
    res.json({ message: "User registered successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Login Route
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // Remove password from user object
    user.password = undefined;

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.json({ token, user: { name: user.name, id: user._id } });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Forgot Password Route
app.post("/api/auth/forgot-password", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;
    await user.save();

    res.json({ message: "Password updated successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Middleware to verify token
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Bearer <token>

  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(403).json({ message: "Invalid token" });
  }
};

// Protected Route
app.get("/api/auth/profile", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Chat Route - Changed from /api/chat/message to /api/chat
app.post("/api/chat", async (req, res) => {
  try {
    const { message, userId } = req.body;
    const username = req.body.user || "User";

    // ✅ Find existing chat or create a new one
    let chat = await Chat.findOne({ userId });
    if (!chat) {
      chat = new Chat({ userId, messages: [] });
    }

    // ✅ Save user's message
    chat.messages.push({ sender: "user", message });

    // ✅ Call Mistral AI using Ollama
    const aiResponse = await axios.post("http://localhost:11434/api/generate", {
      model: "mistral",
      prompt: `
        You are a career guidance chatbot.
        The user is answering career-related questions step by step.
        Address the user by their name: ${username}.
        Ask them only one question at a time based on their last response.
        Once enough questions are answered, recommend a career domain.

        Conversation so far:
        ${chat.messages.map(
          (msg) => `${msg.sender === "user" ? username : "AI"}: ${msg.message}`
        ).join("\n")}

        AI:
      `,
      stream: false
    });

    let aiMessage = aiResponse.data.response.trim();
    aiMessage = aiMessage.replace(/AI: AI:/g, "AI:").trim();

    // ✅ Save AI's message
    chat.messages.push({ sender: "bot", message: aiMessage });

    await chat.save(); // ✅ Save updated chat document

    res.json({ reply: aiMessage });
  } catch (error) {
    console.error("Error in /api/chat:", error);
    res.status(500).json({ error: "Failed to get a response from AI" });
  }
});

// Get previous chat messages for a user
app.get("/api/chat/history/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const chat = await Chat.findOne({ userId });

    if (!chat) {
      return res.json({ messages: [] }); // No chat history yet
    }

    res.json({ messages: chat.messages });
  } catch (error) {
    console.error("Error fetching chat history:", error);
    res.status(500).json({ error: "Failed to fetch chat history" });
  }
});

// Start Server
const PORT = process.env.PORT || 5000;                                                    
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
