import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';
import { useState } from 'react';
import Bejegyzes from './components/Bejegyzes.jsx';
import useBejegyzesek from './hooks/useBejegyzesek.js';

export default function App() {
  const { bejegyzesek, ujBejegyzes, swapKedvenc } = useBejegyzesek([
    { cim: 'Cim 1', hely: 'Luxemburg', leiras: 'Jou hely' },
    { cim: 'Cim 2', hely: 'Bugyi' },
    { cim: 'Cim 3', hely: 'Bács' },
  ]);

  const [ujBejegyzesCim, setUjBejegyzesCim] = useState('');
  const [ujBejegyzesHely, setUjBejegyzesHely] = useState('');
  const kedvencSzam = bejegyzesek.filter((b) => b.kedvenc === true).length;

  return (
    <View style={styles.container}>
      <Text>
        Bejegyzések: {bejegyzesek.length} \ Kedvenc: {kedvencSzam}
      </Text>
      <TextInput value={ujBejegyzesCim} onChangeText={setUjBejegyzesCim}></TextInput>
      <TextInput value={ujBejegyzesHely} onChangeText={setUjBejegyzesHely}></TextInput>
      <Button title="Add" onPress={() => ujBejegyzes(ujBejegyzesCim, ujBejegyzesHely)}></Button>
      {bejegyzesek.map((bej, index) => (
        <Bejegyzes
          key={index}
          index={index}
          cim={bej.cim}
          hely={bej.hely}
          kedvenc={bej.kedvenc}
          leiras={bej.leiras}
          swapKedvenc={swapKedvenc}
        ></Bejegyzes>
      ))}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 32,
    backgroundColor: '#fff',
  },
});
