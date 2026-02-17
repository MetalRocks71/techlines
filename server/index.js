import dotenv from "dotenv"
dotenv.config()
import connectToDatabase from "./db.js"
import cors from "cors"
import express from "express"

// Routes
import productRoutes from "./routes/productRoutes.js"

connectToDatabase()
const app = express()
app.use(express.json())
app.use(cors())

//Use Routes with the prefix /api/products

app.use('/api/products', productRoutes)

// localhost:5000/api/products - this is the endpoint to get all products from the database

const port = 5000

app.get('/', (req, res) =>{

    res.send('Api is running...')
})

app.listen(port, () => {

console.log(`Server runs on port ${port}`);


})