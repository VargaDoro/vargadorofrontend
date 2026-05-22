import axios from 'axios';
import { createContext, useCallback, useEffect, useState } from 'react';

export const EsemenyContext=createContext();
export function EsemenyProvider({children}){
    const[loading, setLoading]=useState(true);
    const[esemenyLista, setEsemenyLista]=useState([]);
    const[kategoriak, setKategoriak]=useState([]);
    
    const getEsemeny=useCallback(()=>{
        axios
        .get("/http://127.0.0.1:8000/api/esemenyek")
        .then((response)=>{
            setLoading(false);
            setEsemenyLista(response.data);
        })
        .catch(function (error){
            console.log(error)
        })
    },[]);
    const getKategoriak=useCallback(()=>{
        axios
        .get("/http://127.0.0.1:8000/api/kategoriak")
        .then((response)=>{
            setLoading(false);
            setKategoriak(response.data);
        })
        .catch(function (error){
            console.log(error)
        })
    },[]);

    useEffect(()=>{
        getEsemeny();
        getKategoriak();
    },[getEsemeny,getKategoriak]);

    return(
        <EsemenyContext.Provider
        value={{
            esemenyLista,
            kategoriak,
            loading,
        }}
        >
            {children}
        </EsemenyContext.Provider>
    )
}