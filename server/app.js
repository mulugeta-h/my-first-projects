const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(morgan('dev'));
app.use(cors({origin:true,credentials:true}));


const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI,{
useNewUrlParser: true,          
useUnifiedTopology: true,    
}).then(() => 
    console.log("Connected to MongoDB")    
).catch((err) => 
    console.error("MongoDB connection error:", err));    

//routes
const testRoutes = require('./routes/test');
app.use('/api', testRoutes);     

    
const server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});