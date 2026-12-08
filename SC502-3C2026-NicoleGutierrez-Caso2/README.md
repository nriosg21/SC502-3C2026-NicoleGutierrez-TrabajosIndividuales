# Orbital Mission Control — Caso de estudio 2

Aplicación académica para administrar naves espaciales. Diseño inspirado en centros de control aeroespacial (no afiliado a NASA). **Proyecto creado desde cero** con Node.js, Express, HTML, CSS y JavaScript nativo.

## Requisitos
- Node.js 18 o superior y npm.
- Visual Studio Code (recomendado).

## Inicio en macOS
1. Descomprime el ZIP y abre la carpeta `OrbitalMissionControl_Entrega_Final` en VS Code (Archivo > Abrir carpeta).
2. Abre **Terminal > Nueva terminal**.
3. Ejecuta `npm install` (requiere conexión a Internet la primera vez).
4. Ejecuta `npm start`.
5. Visita **http://localhost:3000**. No abras los HTML directamente con doble clic: necesitan el servidor.
6. Para detener: `Ctrl + C`.

## Páginas
- `/index.html` — dashboard, datos reales y visualización espacial artística.
- `/consulta.html` — lista ordenada con disponibles primero; búsqueda y filtros sin recargar.
- `/mision.html` — asignación a naves disponibles, validación y confirmación.

## API
- `GET /api/naves`: `{exito:true,naves:[...]}`.
- `PUT /api/naves/:id/mision`: cuerpo JSON `{ "piloto": "Ana Vega", "destino": "Marte" }`.
- Errores: `400` entrada inválida, `404` nave no encontrada, `409` nave no disponible, `500` fallo interno.
- La fecha se crea en el **servidor** en formato ISO 8601 UTC; el navegador la presenta en hora local.

## Datos
`data/naves.json` contiene las tres naves exigidas. Se actualiza automáticamente cuando se asigna una misión. Para repetir una demostración desde cero, detén el servidor y restaura el archivo JSON original del ZIP. No edites datos desde el navegador.

## Pruebas
`npm test` ejecuta pruebas automáticas del controlador y la persistencia sin modificar el archivo original. Comprueba GET, PUT, validaciones, duplicados, errores y fecha generada por el servidor.

## Lista de comprobación para la entrega
1. `npm install`, `npm test`, `npm start`.
2. Abre el dashboard y comprueba 3 naves (2 disponibles, 1 mantenimiento).
3. En Consulta, filtra por estado y busca `Nebula` sin recargar.
4. En Misión, asigna `Nebula X1` a un piloto y destino; confirma.
5. Comprueba en Consulta el estado `En misión`, piloto, destino y fecha.
6. Revisa `data/naves.json` en VS Code: los datos deben persistir tras reiniciar el servidor.
7. Intenta asignar la misma nave nuevamente: no debe aparecer en el selector y la API debe rechazarla.

## Estructura
- `server.js`: configuración de Express y errores.
- `routes/`: endpoints.
- `controllers/`: reglas de negocio y validaciones.
- `services/`: lectura y escritura con `fs`, guardado temporal y serialización.
- `data/naves.json`: persistencia local.
- `public/`: vistas y archivos CSS/JS externos; Fetch API y DOM.
- `tests/`: pruebas automatizadas.

**Nota:** Las órbitas, el planeta y la telemetría decorativa son visualizaciones artísticas. Las cifras de flota sí proceden del JSON servido por Express.


## Gestión ampliada de misiones

Abre `/gestion.html` para editar piloto y destino, finalizar una misión, consultar el historial y agregar o quitar participantes. Los participantes son tripulantes adicionales al piloto; se respeta la capacidad máxima de la nave. Las misiones finalizadas son de solo lectura y quedan archivadas en `data/misiones.json`. Al finalizar, la nave vuelve a Disponible.

### API adicional

- `GET /api/misiones` — historial completo
- `PUT /api/misiones/:id` — editar piloto y destino
- `PUT /api/misiones/:id/finalizar` — finalizar y liberar nave
- `POST /api/misiones/:id/participantes` — agregar participante `{ "nombre": "..." }`
- `DELETE /api/misiones/:id/participantes/:participanteId` — quitar participante

Estas son ampliaciones solicitadas, adicionales al enunciado académico.
