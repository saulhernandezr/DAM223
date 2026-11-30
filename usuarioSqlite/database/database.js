import * as SQLite from 'expo-sqlite';

let databasePromise;

export async function obtenerBaseDatos(){
  if(!databasePromise){
    databasePromise = await SQLite.openDatabaseAsync('usuarios.db').catch((error)=>{

    
    databasePromise=null;
    throw error;
    });
  }
  return databasePromise;
}

export async function crearBD() {
    const db=await obtenerBaseDatos();

    await db.execAsync(
            `CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      edad INTEGER NOT NULL
    );`
    );
}
