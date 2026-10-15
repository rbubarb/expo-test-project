import { View, Text, Button } from 'react-native';
import { useState } from 'react';

export default function Bejegyzes({ cim, hely, leiras, setKedvencSzam }) {
  const [kedvenc, setKedvenc] = useState(false);

  return (
    <View>
      <Text>{cim}</Text>
      <Text>{hely}</Text>
      {leiras && <Text>{leiras}</Text>}
      <Text>{kedvenc ? 'Kedvenc' : 'Nem Kedvenc'}</Text>
      <Button title="Kedvenc" onPress={() => {
          setKedvenc((k) => !k);
          setKedvencSzam((b) => (!kedvenc) ? b+1 : b-1);
        }}></Button>
    </View>
  );
}
