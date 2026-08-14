import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = parseInt(process.env.PORT || '3000');

app.get('/', (req, res) => {
    res.json({message: 'API rodando'});
});

app.listen(port, () => {
    console.log(`servidor rodando na ${port}`);
});