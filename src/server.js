import express from 'express';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';
import userRoute from './routes/users.js';
import productRoute from './routes/products.js';
import todoRoute from './routes/todoRoutes.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
})

app.use('/user', userRoute);

app.use('/products', productRoute);
app.use('/todo', todoRoute);

const port = process.env.PORT || 5003;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})

