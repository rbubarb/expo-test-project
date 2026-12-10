import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Pressable, ScrollView, useWindowDimensions } from 'react-native';
import { useState } from 'react';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import Bejegyzes from './components/Bejegyzes.jsx';
import useBejegyzesek from './hooks/useBejegyzesek.js';
import Gomb from './components/Gomb.js';

export default function App() {
  const { bejegyzesek, szurtBejegyzesek, ujBejegyzes, swapKedvenc, search, setSearch, szures, setSzures } =
    useBejegyzesek([
      { cim: 'Cim 4', hely: 'Karakószörcsök', kedvenc: false },
      { cim: 'Cim 1', hely: 'Luxemburg', leiras: 'Jou hely', kedvenc: false, url:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKETL4uFQVIPUQw76thjJuxcSU8aoJUXmuVo0EwDyTkQ&s=10" },
      { cim: 'Cim 2', hely: 'Bugyi', kedvenc: false },
      { cim: 'Cim 3', hely: 'Bács', kedvenc: false },
    ]);

  const [ujBejegyzesCim, setUjBejegyzesCim] = useState('');
  const [ujBejegyzesHely, setUjBejegyzesHely] = useState('');
  const kedvencSzam = bejegyzesek.filter((b) => b.kedvenc === true).length;

  const szuresTitles = ['Összes', 'Kedvenc', 'Nem kedvenc'];

  const {height, width} = useWindowDimensions();

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
      
        <Text>Keresés:</Text>
        <View style={styles.searcharea}>
          <TextInput
            style={styles.searchbar}
            value={search}
            onChangeText={setSearch}
            placeholder="Keresés..."
          ></TextInput>
        </View>
        <Gomb
          onPress={() => setSzures('all')}
          style={({ pressed }) => [styles.button, pressed && styles.buttonpressed]}
          cim={szures === 'all' ? `> ${szuresTitles[0]} <` : szuresTitles[0]}
        />
        <Gomb
          onPress={() => setSzures('kedvenc')}
          style={({ pressed }) => [styles.button, pressed && styles.buttonpressed]}
          cim={szures === 'kedvenc' ? `> ${szuresTitles[1]} <` : szuresTitles[1]}
        />
        <Gomb
          onPress={() => setSzures('nem-kedvenc')}
          style={({ pressed }) => [styles.button, pressed && styles.buttonpressed]}
          cim={szures === 'nem-kedvenc' ? `> ${szuresTitles[2]} <` : szuresTitles[2]}
        />

        <View style={styles.stats}>
          <Text style={styles.leftstat}>Bejegyzések: {bejegyzesek.length}</Text>
          <Text style={styles.rightstat}>Kedvenc: {kedvencSzam}</Text>
        </View>

        <TextInput
          style={[styles.addbar, ujBejegyzesCim === '' && styles.redaddbar]}
          value={ujBejegyzesCim}
          onChangeText={setUjBejegyzesCim}
          placeholder="Cím..."
        ></TextInput>
        <TextInput
          style={[styles.addbar, ujBejegyzesHely === '' && styles.redaddbar]}
          value={ujBejegyzesHely}
          onChangeText={setUjBejegyzesHely}
          placeholder="Hely..."
        ></TextInput>
        <Gomb
          onPress={() => {
            ujBejegyzes(ujBejegyzesCim, ujBejegyzesHely);
            setUjBejegyzesCim('');
            setUjBejegyzesHely('');
          }}
          style={({ pressed }) => [styles.button, pressed && styles.buttonpressed]}
          cim={'Hozzáad'}
        />
        
        <ScrollView style={[styles.bejview]} contentContainerStyle={[styles.contentContainer, (width >= 600) && {flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start',}]}>
          {szurtBejegyzesek.map((bej, index) => (
            <Bejegyzes
              key={index}
              index={index}
              cim={bej.cim}
              hely={bej.hely}
              kedvenc={bej.kedvenc}
              leiras={bej.leiras}
              swapKedvenc={swapKedvenc}
              url={bej.url}
            ></Bejegyzes>
          ))}
        </ScrollView>

        
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingTop: 48,
    backgroundColor: '#fff',
    flex: 1,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  leftstat: {
    flex: 1,
    textAlign: 'left',
  },
  rightstat: {
    flex: 1,
    textAlign: 'right',
  },
  searcharea: {
  },
  searchbar: {
    borderWidth: 1,
    borderColor: '#000',
    padding: 4,
    borderRadius: 4
  },
  addbar: {
    borderWidth: 1,
    borderColor: '#000',
    padding: 4,
    borderRadius: 4,
    height: 'auto'
  },
  redaddbar: {
    borderColor: '#F00',
  },
  button: {
    backgroundColor: '#000',
    padding: 8,
  },
  buttonpressed: {
    backgroundColor: '#666',
  },
  buttontext: {
    color: '#eee',
  },
  bejview: {
    
  },
  contentContainer: {
    paddingVertical: 16,
    gap: 16,
    width: '100%',
  }
});
