import {Stack} from "expo-router";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { crearBD } from '../database/database';

export default function RootLayout(){
    const [lista, setLista]=useState(false);

    useEffect(()=>{
        crearBD().then(()=>setLista(true)).catch((error)=>console.error(error))
    },[]);
    if(!lista){
        return(
            <View style={{ flex: 1, justifyContent: 'center', alignItems:'center'}}>
                <Text>iniciando base de datos</Text>
            </View>
        );
    }

    return(
    <Stack>

    <Stack.Screen
    name="(tabs)"
    options={{headerShown:false}}
    />

    <Stack.Screen
    name="detalle"
    options={{title:"Detalle de usuario"}}
    />

    <Stack.Screen
    name="actualiza"
    options={{title:"cambios del usuario"}}
    />
    

    </Stack>
    );
}