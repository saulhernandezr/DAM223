
/* guardar informacion */
export async function guardarDatos(clave, datos){
    try{
        localStorage.setItem(clave, JSON.stringify(datos));
        return true;
    }catch(error){
        console.error("error al guardar:", error);
        return false;
    }
}

/* recupera informacion */
export async function obtenerDatos(clave){
    try{
        const datos=localStorage.getItem(clave);
        return datos?JSON.parse(datos):[];
    }catch(error){
        console.error("error al recuperar:", error);
        return [];
    }
}

/* elimina informacion */
export async function eliminarDatos(clave){
    try{
        localStorage.removeItem(clave);
        return true;
    }catch(error){
        console.error("error al eliminar:", error);
        return false;
    }
}
