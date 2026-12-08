const store = require('../services/navesStore');
const orden = { 'Disponible': 0, 'En misión': 1, 'Mantenimiento': 2 };
exports.listar = async (req, res, next) => {
  try {
    const naves = await store.leer();
    naves.sort((a, b) => (orden[a.estado] ?? 99) - (orden[b.estado] ?? 99) || a.id - b.id);
    res.json({ exito: true, naves });
  } catch (error) { next(error); }
};
exports.asignarMision = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ exito: false, mensaje: 'Identificador inválido.' });
    const piloto = req.body?.piloto;
    const destino = req.body?.destino;
    if (typeof piloto !== 'string' || typeof destino !== 'string' || !piloto.trim() || !destino.trim() || piloto.trim().length > 100 || destino.trim().length > 100) {
      return res.status(400).json({ exito: false, mensaje: 'Piloto y destino son obligatorios (máximo 100 caracteres).' });
    }
    const resultado = await store.actualizar(async (naves, misiones) => {
      const nave = naves.find(n => n.id === id);
      if (!nave) return { status: 404, mensaje: 'La nave no existe.', guardar: false };
      if (nave.estado !== 'Disponible') return { status: 409, mensaje: 'Solo se pueden asignar misiones a naves disponibles.', guardar: false };
      nave.estado = 'En misión';
      nave.pilotoAsignado = piloto.trim();
      nave.destino = destino.trim();
      nave.fechaSalida = new Date().toISOString();
      const idMision=misiones.reduce((max,m)=>Math.max(max,m.id),0)+1;
      misiones.push({id:idMision,naveId:nave.id,nombreNave:nave.nombreNave,piloto:piloto.trim(),destino:destino.trim(),participantes:[],estado:'En misión',fechaSalida:nave.fechaSalida,fechaFinalizacion:null});
      return { status: 200, mensaje: 'Misión asignada correctamente.', nave, guardar: true };
    });
    res.status(resultado.status).json({ exito: resultado.status === 200, mensaje: resultado.mensaje, ...(resultado.nave ? { nave: resultado.nave } : {}) });
  } catch (error) { next(error); }
};
