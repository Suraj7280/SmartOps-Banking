const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

const genaiRoutes = require('./routes/genaiRoutes');
app.use('/api', genaiRoutes);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});