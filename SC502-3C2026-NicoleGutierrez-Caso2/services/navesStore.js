const fs=require('node:fs/promises');
const path=require('node:path');
const archivo=process.env.NAVES_DATA_FILE||path.join(__dirname,'..','data','naves.json');
const archivoMisiones=process.env.MISIONES_DATA_FILE||path.join(path.dirname(archivo),'misiones.json');
async function leer(){const data=JSON.parse(await fs.readFile(archivo,'utf8'));if(!Array.isArray(data))throw Error('Datos de naves inválidos');return data;}
async function leerMisiones(){try{const data=JSON.parse(await fs.readFile(archivoMisiones,'utf8'));if(!Array.isArray(data))throw Error('Datos de misiones inválidos');return data;}catch(e){if(e.code==='ENOENT')return [];throw e;}}
async function guardar(file,data){const tmp=file+'.tmp';await fs.writeFile(tmp,JSON.stringify(data,null,2)+'\n');await fs.rename(tmp,file);}
let cola=Promise.resolve();
function actualizar(operacion){const tarea=cola.then(async()=>{const naves=await leer();const misiones=await leerMisiones();const resultado=await operacion(naves,misiones);if(resultado.guardar){await guardar(archivo,naves);await guardar(archivoMisiones,misiones);}return resultado;});cola=tarea.catch(()=>{});return tarea;}
module.exports={leer,leerMisiones,actualizar};
