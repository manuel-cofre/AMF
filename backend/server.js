const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const filePath = './visitas.json';

// Inicializa archivo si no existe
if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, JSON.stringify({ visitas: 0 }));
}

app.get('/api/visitas', (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath));
  res.json({ total: data.visitas });
});

app.post('/api/visitas', (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath));
  data.visitas += 1;
  fs.writeFileSync(filePath, JSON.stringify(data));
  res.json({ total: data.visitas });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
