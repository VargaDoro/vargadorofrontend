import React, { useContext, useMemo, useState } from 'react'
import { EsemenyContext } from '../contexts/EsemenyContext';
import Esemeny from './Esemeny';
import './esemenyek.css'

export default function Esemenyek() {
    const [kategoria, setKategoria]=useState("");
    const {esemenyekLista, kategoriak, loading}=useContext(EsemenyContext);

    const szurtLista = useMemo(()=>{
        return esemenyekLista.filter((k)=>k.kategoria===kategoria).slice(0,10);
    },[esemenyekLista,kategoria]);

    if(loading){
        return <div>
            Tölt...
        </div>
    }

    if(!szurtLista||szurtLista.length===0){
        return <div className='alert alert-warning'>
            hiba betöltés folyamán
        </div>
    }

    function handleChange(e){
        setKategoria(e.target.value);
    }

    return (
        <div className='kartyak'>
            <select id='kategoria' className='form-select' value={kategoria} onChange={handleChange}>
                <option value=''>Összes kategória</option>
                {kategoriak.map((kat)=>(
                    <option key={kat.id} value={kat.kategoria_nev}>
                    </option>
                ))}
                {szurtLista.map((esemeny)=>(
                    <Esemeny key={esemeny.id} esemeny={esemeny}/>
                ))}
            </select>
        </div>
    )
}
