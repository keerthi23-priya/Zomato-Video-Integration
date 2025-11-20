// run server
require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/db/data');


connectDB();

app.listen(3000, ()=>{
    console.log("Server is Running...")
})