// index.js
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

/**
 * Utility function: alternate caps string from reversed alphabets
 * Example: ["A","B","C"] -> reverse -> "CBA" -> "CbA"
 */
function alternatingCaps(str) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    result += i % 2 === 0 ? str[i].toUpperCase() : str[i].toLowerCase();
  }
  return result;
}

// Hardcoded details (you can edit these)
const FULL_NAME = "john_doe";
const DOB = "17091999"; // ddmmyyyy
const EMAIL = "john@xyz.com";
const ROLL_NUMBER = "ABCD123";

// POST /bfhl
app.post("/bfhl", (req, res) => {
  try {
    const inputData = req.body.data;

    if (!Array.isArray(inputData)) {
      return res.status(400).json({
        is_success: false,
        error: "Invalid input, expected 'data' array",
      });
    }

    let odd_numbers = [];
    let even_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;

    inputData.forEach((item) => {
      if (/^-?\d+$/.test(item)) {
        // It's a number (as string)
        let num = parseInt(item, 10);
        sum += num;
        if (num % 2 === 0) {
          even_numbers.push(item);
        } else {
          odd_numbers.push(item);
        }
      } else if (/^[a-zA-Z]+$/.test(item)) {
        // Alphabetic string
        alphabets.push(item.toUpperCase());
      } else {
        // Special characters
        special_characters.push(item);
      }
    });

    // Concat string logic
    const concat_string = alternatingCaps(
      alphabets.join("").split("").reverse().join("")
    );

    return res.status(200).json({
      is_success: true,
      user_id: `${FULL_NAME}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string,
    });
  } catch (err) {
    return res.status(500).json({
      is_success: false,
      error: "Something went wrong",
    });
  }
});

// Root health check
app.get("/", (req, res) => {
  res.send("API is running. Use POST /bfhl");
});

// For local run
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
