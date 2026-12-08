const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const fixture = [
  {id:1,nombreNave:'Nebula X1',modelo:'Exploradora',capacidad:8,estado:'Disponible',pilotoAsignado:null,destino:null,fechaSalida:null},
  {id:2,nombreNave:'Titan Z4',modelo:'Carga',capacidad:20,estado:'Mantenimiento',pilotoAsignado:null,destino:null,fechaSalida:null},
  {id:3,nombreNave:'Orion V2',modelo:'Combate',capacidad:5,estado:'Disponible',pilotoAsignado:null,destino:null,fechaSalida:null}
];
function ejecutarCaso(archivo, caso) {
  const code = `const c=require('./controllers/navesController');const assert=require('node:assert/strict');const fs=require('node:fs');
  const req={params:{id:'1'},body:{piloto:'Ana Vega',destino:'Marte'}};
  let respuesta;const res={status(n){this.codigo=n;return this},json(v){respuesta={status:this.codigo||200,...v};return this}};
  (async()=>{await c.listar({},res,e=>{throw e});assert.equal(respuesta.naves[0].estado,'Disponible');
  ${caso}
  })().catch(e=>{console.error(e);process.exitCode=1});`;
  return spawnSync(process.execPath,['-e',code],{cwd:path.join(__dirname,'..'),env:{...process.env,NAVES_DATA_FILE:archivo},encoding:'utf8'});
}
async function withData(fn){const dir=await fs.mkdtemp(path.join(os.tmpdir(),'orbital-test-'));const file=path.join(dir,'naves.json');await fs.writeFile(file,JSON.stringify(fixture));try{await fn(file)}finally{await fs.rm(dir,{recursive:true,force:true})}}
test('GET lista tres naves, disponibles primero',async()=>withData(async file=>{const r=ejecutarCaso(file,`assert.equal(respuesta.naves.length,3);assert.deepEqual(respuesta.naves.map(n=>n.id),[1,3,2]);`);assert.equal(r.status,0,r.stderr)}));
test('PUT asigna misión, genera fecha y persiste JSON',async()=>withData(async file=>{const r=ejecutarCaso(file,`await c.asignarMision(req,res,e=>{throw e});assert.equal(respuesta.status,200);assert.equal(respuesta.nave.estado,'En misión');assert.ok(!Number.isNaN(Date.parse(respuesta.nave.fechaSalida)));`);assert.equal(r.status,0,r.stderr);const data=JSON.parse(await fs.readFile(file,'utf8'));assert.equal(data[0].pilotoAsignado,'Ana Vega');assert.equal(data[0].destino,'Marte');assert.equal(data[0].estado,'En misión')}));
test('PUT rechaza nave en mantenimiento',async()=>withData(async file=>{const r=ejecutarCaso(file,`req.params.id='2';await c.asignarMision(req,res,e=>{throw e});assert.equal(respuesta.status,409);`);assert.equal(r.status,0,r.stderr)}));
test('PUT rechaza misión duplicada',async()=>withData(async file=>{const r=ejecutarCaso(file,`await c.asignarMision(req,res,e=>{throw e});await c.asignarMision(req,res,e=>{throw e});assert.equal(respuesta.status,409);`);assert.equal(r.status,0,r.stderr)}));
test('PUT valida campos y nave inexistente',async()=>withData(async file=>{const r=ejecutarCaso(file,`req.body.piloto=' ';await c.asignarMision(req,res,e=>{throw e});assert.equal(respuesta.status,400);req.body.piloto='Ana';req.params.id='999';await c.asignarMision(req,res,e=>{throw e});assert.equal(respuesta.status,404);`);assert.equal(r.status,0,r.stderr)}));
test('PUT rechaza identificador inválido',async()=>withData(async file=>{const r=ejecutarCaso(file,`req.params.id='xyz';await c.asignarMision(req,res,e=>{throw e});assert.equal(respuesta.status,400);`);assert.equal(r.status,0,r.stderr)}));
