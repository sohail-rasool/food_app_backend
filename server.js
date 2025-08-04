// server.js
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";
import cookieParser from "cookie-parser";
import userRoutes from "./routes/user.js";


dotenv.config();
const app = express();

const port = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
// app.use(cors());
app.use(cookieParser());
app.use(
  cors({
    origin: "*", // Allow all origins
    credentials: true,
  })
);


// Api's
app.use("/api/users", userRoutes);



app.use(notFound); // Catch 404s
app.use(errorHandler); // Custom error handler

// app.listen(port, () => {
//   console.log(`Server running in ${process.env.NODE_ENV} mode on port ${port}`);
// });

// IMPORTANT: listen on 0.0.0.0
// Listen on all interfaces (important!)
app.listen(3000, '0.0.0.0', () => {
  console.log('🚀 Server running at http://192.168.1.25:3000');
});

