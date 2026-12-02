const express = require('express');
const path = require('path');

const app = express();

app.use(express.static(path.resolve(__dirname, '../public')));

const port = Number(process.env.PORT) || 4452;
app.listen(port, '0.0.0.0', () => {
  console.log(`Cheese game listening on http://localhost:${port}`);
});