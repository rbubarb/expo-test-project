import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';
import { useState } from 'react';
import Bejegyzes from './components/Bejegyzes.jsx';
import useBejegyzesek from './hooks/useBejegyzesek.js';

export default function App() {
  const { bejegyzesek, szurtBejegyzesek, ujBejegyzes, swapKedvenc, search, setSearch, szures, setSzures } =
    useBejegyzesek([
      { cim: 'Cim 1', hely: 'Luxemburg', leiras: 'Jou hely', kedvenc: false },
      { cim: 'Cim 2', hely: 'Bugyi', kedvenc: false },
      { cim: 'Cim 3', hely: 'Bács', kedvenc: false },
    ]);

  const [ujBejegyzesCim, setUjBejegyzesCim] = useState('');
  const [ujBejegyzesHely, setUjBejegyzesHely] = useState('');
  const kedvencSzam = bejegyzesek.filter((b) => b.kedvenc === true).length;

  const szuresTitles = ['Összes', 'Kedvenc', 'Nem kedvenc'];

  return (
    <View style={styles.container}>
      <Text>Keresés:</Text>
      <TextInput value={search} onChangeText={setSearch} placeholder="Keresés..."></TextInput>
      <Button
        onPress={() => setSzures('all')}
        title={szures === 'all' ? `> ${szuresTitles[0]} <` : szuresTitles[0]}
      ></Button>
      <Button
        onPress={() => setSzures('kedvenc')}
        title={szures === 'kedvenc' ? `> ${szuresTitles[1]} <` : szuresTitles[1]}
      ></Button>
      <Button
        onPress={() => setSzures('nem-kedvenc')}
        title={szures === 'nem-kedvenc' ? `> ${szuresTitles[2]} <` : szuresTitles[2]}
      ></Button>
      <Text>
        Bejegyzések: {bejegyzesek.length} \ Kedvenc: {kedvencSzam}
      </Text>
      <TextInput value={ujBejegyzesCim} onChangeText={setUjBejegyzesCim} placeholder="Cím..."></TextInput>
      <TextInput value={ujBejegyzesHely} onChangeText={setUjBejegyzesHely} placeholder="Hely..."></TextInput>
      <Button
        title="Add"
        onPress={() => {
          ujBejegyzes(ujBejegyzesCim, ujBejegyzesHely);
          setUjBejegyzesCim('');
          setUjBejegyzesHely('');
        }}
      ></Button>
      {szurtBejegyzesek.map((bej, index) => (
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
