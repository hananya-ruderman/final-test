import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import dotenv from 'dotenv'
import { connectToDB } from './utils/dbConn.js'
import launchers from './routes/launchers.routes.js'




dotenv.config()
const port = process.env.SERVER_PORT

const app = express()

app.use(cors())
app.use(morgan('tiny'))
app.use(express.json())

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
