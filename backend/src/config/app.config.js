import dotenv from "dotenv";

dotenv.config();

const config = {
  port: Number(process.env.PORT) || 3000,
  frontendUrl: process.env.FRONTEND_URL || "http://127.0.0.1:5500",
  nodeEnv: process.env.NODE_ENV || "development"
};

export default config;