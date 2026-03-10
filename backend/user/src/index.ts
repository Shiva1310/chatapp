import express from 'express';
import dotenv from "dotenv"
import connectDb from './config/db.js';
import dns from "dns";
import { createClient } from 'redis';
import userRouter from "./routes/user.js"
dotenv.config()

const app = express();

app.use("api/v1",userRouter)
try {
    dns.setServers(['8.8.8.8', '8.8.4.4']);
    console.log("DNS servers set to Google DNS (8.8.8.8, 8.8.4.4)");
} catch (e) {
    console.log("Failed to set DNS servers:", e);
}
connectDb();
const redisUrl = process.env.REDIS_URL;

if (!redisUrl) {
  throw new Error("REDIS_URL is not defined in environment variables");
}
export const redisClient= createClient({
    url: redisUrl,
})

redisClient.connect()
.then(()=>{
    console.log("connected to redis")
}
)
.catch(console.error)
const port = process.env.PORT;

app.listen(port, () => {
    console.log(`server is listening at ${port}`)
})