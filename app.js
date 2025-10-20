import express from 'express';

const PORT = 3001;
const app = express();

app.get('/', (req, res) => {
  res.send('hello world');
});

app.listen(PORT, (err) => {
  console.log('Server Started');
  console.log(err);
});
