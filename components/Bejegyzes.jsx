import { View, Text, Button } from 'react-native';

export default function Bejegyzes({ index, cim, hely, leiras, kedvenc, swapKedvenc }) {
  return (
    <View>
      <Text>{cim}</Text>
      <Text>{hely}</Text>
      {leiras && <Text>{leiras}</Text>}
      <Text>{kedvenc ? 'Kedvenc' : 'Nem Kedvenc'}</Text>
      <Button
        title={kedvenc ? 'Ne legyen kedvenc' : 'Kedvenc'}
        onPress={() => {
          swapKedvenc(index);
        }}
      ></Button>
    </View>
  );
}
