import { useState, useEffect } from "react";

export default function useBejegyzesek(){
  const [bejegyzesek, setBejegyzesek] = useState([]);

  useEffect(()=>{
    setBejegyzesek([
      { cim: 'Cim 1', hely: 'Luxemburg', leiras: 'Jou hely', kedvenc:false},
      { cim: 'Cim 2', hely: 'Bugyi', kedvenc:false},
      { cim: 'Cim 3', hely: 'Bács', kedvenc:false},
    ]);
  },[])

  const ujBejegyzes = (cim,hely) => {setBejegyzesek(b=>[...b, {cim, hely, kedvenc:false}])};

}
