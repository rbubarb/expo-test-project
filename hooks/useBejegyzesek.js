import { useState, useMemo } from 'react';

export default function useBejegyzesek(defaultBejegyzesek) {
  const [bejegyzesek, setBejegyzesek] = useState(defaultBejegyzesek);

  const [search, setSearch] = useState('');
  const [szures, setSzures] = useState('all');

  const ujBejegyzes = (cimProp, helyProp) => {
    if (cimProp !== '' && helyProp !== '') {
      setBejegyzesek((b) => [...b, { cim: cimProp, hely: helyProp, kedvenc: false }]);
    }
  };

  const swapKedvenc = (index) => {
    setBejegyzesek((b) => b.map((bej, i) => (i === index ? { ...bej, kedvenc: !bej.kedvenc } : bej)));
  };

  const szurtBejegyzesek = useMemo(() => {
    const tempFiltered = bejegyzesek.filter(
      (b) => b.cim.toLowerCase().includes(search.toLowerCase()) || b.hely.toLowerCase().includes(search.toLowerCase()),
    );
    switch (szures) {
      case 'all':
        return tempFiltered;
      case 'kedvenc':
        return tempFiltered.filter((b) => b.kedvenc);
      case 'nem-kedvenc':
        return tempFiltered.filter((b) => b.kedvenc === false);
      default:
        return tempFiltered;
    }
  }, [search, bejegyzesek, szures]);

  return {
    bejegyzesek,
    szurtBejegyzesek,
    ujBejegyzes,
    swapKedvenc,
    search,
    setSearch,
    szures,
    setSzures,
  };
}
