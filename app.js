const express = require("express");
const User = require("./mongo"); // Import the user model
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Login Route
app.post("/", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.json("notexist");
    }

    // Compare stored password directly (no decryption)
    if (user.password === password) {
      return res.json({ status: "exist", name: user.name });
    } else {
      return res.json("incorrect");
    }
  } catch (error) {
    console.error("Error during login:", error);
    return res.status(500).json("fail");
  }
});

// Signup Route
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  const newUser = {
    name,
    email,
    password, // Store password directly (plain text)
  };

  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.json("exist");
    }

    await User.create(newUser);
    return res.json("success");
  } catch (error) {
    console.error("Error during signup:", error);
    return res.status(500).json("fail");
  }
});

// Start the server
app.listen(8000, () => {
  console.log("Server is running on port 8000");
});
