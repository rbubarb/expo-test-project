import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function Bejegyzes({ index, cim, hely, leiras, kedvenc, swapKedvenc }) {
  return (
    <View style={[styles.card, kedvenc && styles.favourite]}>
      <Text style={styles.title}>
        {cim} {"\n"}
        <Text style={styles.place}>Helyszín: {hely}</Text> {"\n"}
        {leiras && <Text numberOfLines={2} style={styles.description}>{leiras}</Text>}
      </Text>
      
      <Pressable
        onPress={() => {
          swapKedvenc(index);
        }}
        style={
          ({pressed}) => [
            styles.button,
            pressed && styles.buttonpressed
          ]
        }
      >
        <Text style={styles.buttontext}>Kedvenc</Text>
      </Pressable>

      

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    margin: 8,
    borderRadius: 16,
    backgroundColor: 'rgb(186, 202, 218)',
    borderWidth: StyleSheet.hairlineWidth,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  title: {
    fontSize: 22,
    fontWeight: 600,
    flex: 1
  },
  place: {
    color: 'rgb(110, 114, 118)'
  },
  description: {
    fontSize: 16,
    fontWeight: 400
  },
  favourite: {
    borderLeftColor: 'rgb(253, 211, 0)',
    borderLeftWidth: 10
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
