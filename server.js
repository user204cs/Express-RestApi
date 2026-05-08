require("dotenv").config();
const app  = require("./app");
const connectDB = require("./data/db");

// Connect to MongoDB
connectDB();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`EduNode démarré → http://localhost:${PORT}`));