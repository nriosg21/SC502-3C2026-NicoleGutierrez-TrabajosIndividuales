const express = require('express');
const path = require('path');
const navesRoutes = require('./routes/navesRoutes');
const app = express();
app.use(express.json({ limit: '10kb' }));
app.use('/api/naves', navesRoutes);
app.use('/api/misiones', require('./routes/misionesRoutes'));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api', (req, res) => res.status(404).json({ exito: false, mensaje: 'Endpoint no encontrado.' }));
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400) return res.status(400).json({ exito: false, mensaje: 'JSON inválido.' });
  console.error(err);
  res.status(500).json({ exito: false, mensaje: 'Error interno del servidor.' });
});
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Flota Galáctica: http://localhost:${port}`));
