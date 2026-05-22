import React, { useContext } from 'react'
import { EsemenyContext } from '../contexts/EsemenyContext'

export default function Esemeny({esemeny}) {
    const{setResztvevok}=useContext(EsemenyContext);
    function pluszResztvevo(){
        setResztvevok((prev)=>prev+1);
    }
  return (
    <div>
      <div class="card">
        <img src={esemeny.kepUrl} class="card-img-top" alt="..."/>
            <div class="card-body">
                <h5 class="card-title">{esemeny.esemeny_nev}</h5>
                <p class="card-text">{esemeny.leiras}</p>
                <a class="btn btn-primary" onClick={pluszResztvevo}>Én is részt veszek</a>
            </div>
        </div>
    </div>
  )
}
