import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';
import { useState } from 'react';
import Bejegyzes from './components/Bejegyzes';

export default function App() {
  const [bejegyzesek, setBejegyzesek] = useState([
    { cim: 'Cim 1', hely: 'Luxemburg', leiras: 'Jou hely' },
    { cim: 'Cim 2', hely: 'Bugyi' },
    { cim: 'Cim 3', hely: 'Bács' },
  ]);

  const [ujBejegyzesCim, setUjBejegyzesCim] = useState('');
  const [ujBejegyzesHely, setUjBejegyzesHely] = useState('');
  const [kedvencSzam, setKedvencSzam] = useState(0);

  return (
    <View style={styles.container}>
      <Text>Bejegyzések: {bejegyzesek.length} \ Kedvenc: {kedvencSzam}</Text>
      <TextInput value={ujBejegyzesCim} onChangeText={setUjBejegyzesCim}></TextInput>
      <TextInput value={ujBejegyzesHely} onChangeText={setUjBejegyzesHely}></TextInput>
      <Button
        title="Add"
        onPress={() => setBejegyzesek((b) => [...b, { cim: ujBejegyzesCim, hely: ujBejegyzesHely }])}
      ></Button>
      {bejegyzesek.map((bej, index) => (
        <Bejegyzes key={index} cim={bej.cim} hely={bej.hely} leiras={bej.leiras} setKedvencSzam={setKedvencSzam}></Bejegyzes>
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
