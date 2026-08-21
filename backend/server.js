const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const motoristaRoutes = require('./src/routes/motoristaRoutes');
app.use('/motoristas', motoristaRoutes);

const onibusRoutes = require('./src/routes/onibusRoutes');
app.use('/onibus', onibusRoutes);

const linhaRoutes = require('./src/routes/linhaRoutes');
app.use('/linhas', linhaRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});