import { useState } from 'react';

export default function useBejegyzesek(defaultBejegyzesek) {
  const [bejegyzesek, setBejegyzesek] = useState(defaultBejegyzesek);

  const ujBejegyzes = (cimProp, helyProp) => {
    setBejegyzesek((b) => [...b, { cim: cimProp, hely: helyProp, kedvenc: false }]);
  };

  const swapKedvenc = (index) => {
    setBejegyzesek((b) => b.map((bej, i) => (i === index ? { ...bej, kedvenc: !bej.kedvenc } : bej)));
  };

  return {
    bejegyzesek,
    ujBejegyzes,
    swapKedvenc,
  };
}
