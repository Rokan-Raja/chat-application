const express = require('express');
const env = require('dotenv').config();
const dbConnection = require('./Config/dbConnection');
const user = require('./Routes/UserRoutes');
const bodyParser = require('body-parser');
const app = express();
app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());
app.use('/api',user);
dbConnection();


const port = process.env.PORT || 3000
app.listen(port, ()=>{ console.log(`The port is Running On ${port}`) })