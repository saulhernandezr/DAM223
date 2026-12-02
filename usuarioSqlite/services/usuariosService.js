
import{ usuarioRegistro, insertarUser, actualizarUser, eliminarUser } from '../repositories/usuariosRepository';


export async function listarUsuarios() {
  return await usuarioRegistro();
}

export async function agregarUser(nombre, edad) {
    if(!nombre || !nombre.trim()){
        throw new Error('el nombre es obligatorio')
    }
    const edadNum=Number(edad);
    if(!Number.isInteger(edadNum) || edadNum<=0){
        throw new Error('la edad debe ser un numero valido')
    }
    return await insertarUser(nombre.trim(), edadNum);
}

export async function modificarUser(id,nombre,edad) {
    const edadNum=Number(edad);
    if(!id){
        throw new Error('el id es obligatorio')
    }
    if(!nombre || !nombre.trim()){
        throw new Error('el nombre es obligatorio')
    }
    if(!Number.isInteger(edadNum) || edadNum<=0){
        throw new Error('la edad debe ser un numero valido')
    }
    await actualizarUser(id, nombre.trim(),edadNum);
}
export async function borrarUser(id) {
    if(!id){
        throw new Error('el id es obligatorio');

    }
    await eliminarUser(id);
}
