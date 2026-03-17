import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import dotenv from 'dotenv'
import { connectToDB } from './utils/dbConn.js'
import launchers from './routes/launchers.routes.js'
import users from './routes/auth.routes.js'
import cookieParser from 'cookie-parser'

dotenv.config()
const port = process.env.SERVER_PORT

const app = express()

const allowedUrls = [
    'http://localhost:5173',
    'http"//127.0.0.1:5173'
]

const corsOptions = {origin : (origin, callback)=> {
    if (!origin) return (callback(null, true))
    if (allowedUrls.includes(origin)) return (callback(null, true))
    return callback("invalid credentials")
}, credentials: true}

app.use(cookieParser())
app.use(cors(corsOptions))
app.use(morgan('tiny'))
app.use(express.json())

app.use('/api/auth', users)
app.use('/api/launchers', launchers)

async function startServer(){
    try {
        app.listen(port, ()=>{
            console.log(`initialize server at port ${port}`);
        })
        await connectToDB()
        console.log("connected to mongodb");
    } catch (error) {
        throw error
    }
}

await startServer()
