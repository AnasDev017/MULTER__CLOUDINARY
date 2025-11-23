import express, { urlencoded } from 'express'
import cors from 'cors'
import router from './routes/routes.js'

const app = express()
app.use(express.json())
app.use(urlencoded({extended:true}))
app.use('/api',router)
app.use(cors())

app.listen(8000,()=>{
    try {
    console.log("server is running");
} catch (error) {
    console.log(error);
}
})




