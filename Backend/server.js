require("dotenv").config({ path: require("path").join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const User = require("./models/User");
const bcrypt = require("bcryptjs");

const app = express();

app.use(cors());
app.use(express.json());

// REGISTER
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        error: "All fields are required.",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        error: "Email already registered.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
    });

    await user.save();

    return res.status(201).json({
      message: "Account created successfully.",
    });
  } catch (error) {
    console.error("Registration error:", error);

    return res.status(500).json({
      error: "Registration failed.",
    });
  }
});

// LOGIN
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required.",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        error: "Invalid email or password.",
      });
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        error: "Invalid email or password.",
      });
    }

    return res.json({
      message: "Login successful!",
      user: {
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      error: "Login failed.",
    });
  }
});

// RESET PASSWORD
app.post("/api/reset-password", async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    if (!email || !newPassword) {
      return res.status(400).json({
        error: "Email and new password are required.",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        error: "No account found with this email.",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    await user.save();

    return res.json({
      message: "Password reset successfully!",
    });
  } catch (error) {
    console.error("Password reset error:", error);

    return res.status(500).json({
      error: "Unable to reset password.",
    });
  }
});

// LOCAL AI CODE EXPLANATION
app.post("/api/explain", async (req, res) => {
  try {
    const { code } = req.body;

    if (!code || !code.trim()) {
      return res.status(400).json({
        error: "Please enter code."
      });
    }

    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 120000);

    try {
      const response = await fetch(
        "http://localhost:11434/api/generate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            model: "qwen2.5-coder:1.5b",
            prompt: `You are an expert beginner-friendly coding tutor.

Analyze the following code carefully.

Explain:
1. Purpose of the code.
2. Each line step by step.
3. Important programming concepts.
4. Expected output, if applicable.
5. Errors or improvements, if any.

Use simple language suitable for students.

Do not invent code or output.

Code:
${code}`,
            stream: false
          }),
          signal: controller.signal
        }
      );

      if (!response.ok) {
        throw new Error(`Ollama error: ${response.status}`);
      }

      const data = await response.json();

      if (!data.response) {
        throw new Error("AI returned an empty response.");
      }

      return res.json({
        explanation: data.response
      });

    } finally {
      clearTimeout(timeout);
    }

  } catch (error) {
    console.error("AI Tutor Error:", error);

    return res.status(503).json({
      error: "AI Tutor is unavailable. Please check whether Ollama is running.",
      details: error.message
    });
  }
});


async function startServer() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing from Backend/.env.");
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected successfully:", mongoose.connection.name);

  app.listen(5000, () => {
    console.log("Backend server running on http://localhost:5000");
  });
}

startServer().catch((error) => {
  console.error("MongoDB connection failed:", error.message);
  process.exitCode = 1;
});