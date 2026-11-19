import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Pressable } from 'react-native';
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
      <View style={styles.searcharea}>
        <TextInput style={styles.searchbar} value={search} onChangeText={setSearch} placeholder="Keresés..."></TextInput>
      </View>
      <Pressable
        onPress={() => setSzures('all')}
        style={
          ({pressed}) => [
            styles.button,
            pressed && styles.buttonpressed
          ]
        }
      >
        <Text style={styles.buttontext}>{szures === 'all' ? `> ${szuresTitles[0]} <` : szuresTitles[0]}</Text>
      </Pressable>
      <Pressable
        onPress={() => setSzures('kedvenc')}
        style={
          ({pressed}) => [
            styles.button,
            pressed && styles.buttonpressed
          ]
        }
      >
        <Text style={styles.buttontext}>{szures === 'kedvenc' ? `> ${szuresTitles[1]} <` : szuresTitles[1]}</Text>
      </Pressable>
      <Pressable
        onPress={() => setSzures('nem-kedvenc')}
        style={
          ({pressed}) => [
            styles.button,
            pressed && styles.buttonpressed
          ]
        }
      >
        <Text style={styles.buttontext}>{szures === 'nem-kedvenc' ? `> ${szuresTitles[2]} <` : szuresTitles[2]}</Text>
      </Pressable>

      <View style={styles.stats}>
        <Text style={styles.leftstat}>
          Bejegyzések: {bejegyzesek.length}
        </Text>
        <Text style={styles.rightstat}>
          Kedvenc: {kedvencSzam}
        </Text>
      </View>
      
      <TextInput style={
        [
          styles.addbar,
          (ujBejegyzesCim == "") && styles.redaddbar
        ]
      } value={ujBejegyzesCim} onChangeText={setUjBejegyzesCim} placeholder="Cím..."></TextInput>
      <TextInput style={
        [
          styles.addbar,
          (ujBejegyzesHely == "") && styles.redaddbar
        ]
      } value={ujBejegyzesHely} onChangeText={setUjBejegyzesHely} placeholder="Hely..."></TextInput>
      <Pressable
        onPress={() => {
          ujBejegyzes(ujBejegyzesCim, ujBejegyzesHely);
          setUjBejegyzesCim('');
          setUjBejegyzesHely('');
        }}
        style={
          ({pressed}) => [
            styles.button,
            pressed && styles.buttonpressed
          ]
        }
      >
        <Text style={styles.buttontext}>Hozzáad</Text>
      </Pressable>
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
    padding: 16,
    paddingTop: 48,
    backgroundColor: '#fff',
  },
  stats: {
    flex: 1,
    flexDirection: 'row'
  },
  leftstat: {
    flex: 1,
    textAlign: 'left'
  },
  rightstat: {
    flex: 1,
    textAlign: 'right'
  },
  searcharea: {
    flex: 1
  },
  searchbar: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#000',
    padding: 4,
    borderRadius: 4
  },
  addbar: {
    borderWidth: 1,
    borderColor: '#000',
    padding: 4,
    borderRadius: 4
  },
  redaddbar: {
    borderColor: '#F00',
  },
  button: {
    backgroundColor: '#000',
    padding: 8
  },
  buttonpressed: {
    backgroundColor: '#666',
  },
  buttontext: {
    color: '#eee'
  }
});
