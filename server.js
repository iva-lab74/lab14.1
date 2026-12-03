require('dotenv').config();

const usersRouter = require('./routes/usersRoutes');
const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());
app.use('/api/users', usersRouter);

//port
const PORT = process.env.PORT || 3000;
//connect to mongo
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
    .catch((err) => console.log('DB error:', err.message));

//start the server
app.listen(PORT, () => console.log(`Server on port ${PORT}`));