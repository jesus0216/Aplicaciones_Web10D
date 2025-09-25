const express = require('express');
const cors = require('cors');
const postsRoutes = require('./routes/posts');

const app = express();
app.use(cors()); // llamadas desde el frontend
app.use(express.json());

app.use('/api/posts', postsRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
console.log(`Backend escuchando en http://localhost:${PORT}`);
});
