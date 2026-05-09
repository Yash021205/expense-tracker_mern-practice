require('dotenv').config();
const crypto = require('crypto');
global.crypto = crypto;
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const expenseRoutes = require('./routes/expenseRoutes');
const app = express();
app.use(express.json());
app.use(cors());
app.use('/api', expenseRoutes);
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));



app.get('/', (req, res) => {
    res.send('Hello World!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => { 
    console.log(`Server running on port ${PORT}`)
});