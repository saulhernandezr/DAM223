import { obtenerBaseDatos } from '../database/database';

export async function usuarioRegistro(){
  const db =await obtenerBaseDatos();
  return await db.getAllAsync(
    'SELECT id, nombre, edad FROM usuarios ORDER BY id DESC'
  );
}

export async function insertarUser(nombre, edad) {
    const db=await obtenerBaseDatos();
    const resultado=await db.runAsync(
        'INSERT INTO usuarios (nombre, edad) VALUES (?,?)', [nombre, edad]
    );
    return{
        id: resultado.lastInsertRowId, nombre, edad,
    }
}

export async function eliminarUser(id) {
    const db=await obtenerBaseDatos();
    await db.runAsync(
        'DELETE FROM usuarios WHERE id=?', [id]
    );
    
}

export async function actualizarUser(id, nombre,edad){
    const db=await obtenerBaseDatos();
    await db.runAsync(
        'UPDATE usuarios SET nombre=?, edad=? WHERE id=?', [nombre,edad,id]
    )
}

