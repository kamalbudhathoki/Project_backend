import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import authRoutes from "./routes/auth.routes.js";
import postRoutes from "./routes/post.routes.js";
import userRoutes from "./routes/user.routes.js";
import errorMiddleware from "./middleware/error.middleware.js";
import fileUpload from "express-fileupload";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use(fileUpload({
    limits: {fileSize:50*1024*1024}
}))
app.use('/uploads', express.static('uploads'));


app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);

app.use("/api/users", userRoutes);
app.use(errorMiddleware);


app.listen(5000, () => console.log("Server running on port 5000"));



