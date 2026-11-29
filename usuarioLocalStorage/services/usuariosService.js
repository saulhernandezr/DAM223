import {guardarDatos, obtenerDatos, eliminarDatos}from "../storage/localStorage";


const CLAVE_USUARIOS="usuarios";

export async function listarUsuarios(){
    return await obtenerDatos(CLAVE_USUARIOS);
}

/* agrega usuarios */
export async function agregarUsuario(usuario){
    const usuarios=await listarUsuarios();
    /* valida que esten llenos los campos */
    if (!usuario.nombre || !usuario.edad){
        throw new Error("todos los campos son obligatorios");
    }

    /* crea usuario, edad y id */
    const nuevoUsuario={
        id:Date.now().toString(),
        nombre:usuario.nombre,
        edad:usuario.edad
    };
    usuarios.push(nuevoUsuario);
    await guardarDatos(CLAVE_USUARIOS, usuarios);
    return nuevoUsuario;
}

/* modificar usuarios */
export async function modificarUsuario(id, datosActualizados){
    const usuarios=await listarUsuarios();
    const nuevosUsuarios=usuarios.map(usuario=>{
        if (usuario.id===id){
            return{...usuario, ...datosActualizados
            };
        }
        return usuario;
    });
    await guardarDatos(CLAVE_USUARIOS, nuevosUsuarios);
    return nuevosUsuarios;
}

/* eliminar usuario */
export async function borrarUsuario(id){
    const usuarios=await listarUsuarios();
    const nuevosUsuarios=usuarios.filter(
        usuario => usuario.id !==id
    );
    await guardarDatos(CLAVE_USUARIOS, nuevosUsuarios);
    return nuevosUsuarios;
}

/* eliminar todos los usuarios */
export async function borrarTodosUsuarios(){
    return await eliminarDatos(CLAVE_USUARIOS);
}
