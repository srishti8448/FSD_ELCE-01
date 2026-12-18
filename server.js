import express from "express";
import connectDB from "./config/db.js"
import employeeRoutes from "./config/controllers/routes/employee.route.js"
const app = express()
//conect to database
connectDB()
//middleware
app.use(express.json())
//routes
app.use("/api/v1/employees", employeeRoutes)


app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`)
    