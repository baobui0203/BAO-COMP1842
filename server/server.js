const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 3000;

// Kết nối MongoDB Atlas
mongoose.connect("mongodb+srv://baobui0203:12345@cluster0.isplakp.mongodb.net/vocabDB?retryWrites=true&w=majority&appName=Cluster0", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ Đã kết nối MongoDB Atlas thành công"))
.catch(err => console.error("❌ Lỗi kết nối MongoDB:", err));

// Middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Load model
require('./api/models/vocabModel');

// Load routes
const routes = require('./api/routes/vocabRoutes');
routes(app);

// Route test
app.get('/', (req, res) => {
  res.send('API Server đang hoạt động!');
});

// Khởi động server
app.listen(port, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${port}`);
});
