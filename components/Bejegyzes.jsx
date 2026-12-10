import { View, Text, Pressable, StyleSheet, Image, useWindowDimensions } from 'react-native';
import Gomb from './Gomb';

export default function Bejegyzes({ index, cim, hely, leiras, kedvenc, swapKedvenc, url}) {
  const {height, width} = useWindowDimensions();

  return (
    <View style={[styles.card, kedvenc && styles.favourite, (width >= 600) && styles.cardthinner]}>
      {url && (
        <Image
          source={{uri: url}}
          style={{width: '100%', height: 160, flex: 1}}
          resizeMode='cover'
        >
          
        </Image>
      )}
      {url && (
        (kedvenc) ? <Text style={styles.star}>*</Text> : ''
      )}
      
      <View style={styles.cardinner}>
        <Text style={styles.title}>
          {cim} {'\n'}
          <Text style={styles.place}>Helyszín: {hely}</Text> {'\n'}
          {leiras && (
            <Text numberOfLines={2} style={styles.description}>
              {leiras}
            </Text>
          )}
        </Text>

        <Gomb
          onPress={() => {
            swapKedvenc(index);
          }}
          cim={'Kedvenc'}
          style={({ pressed }) => [styles.button, pressed && styles.buttonpressed]}
        />
      </View>
      
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: 'rgb(186, 202, 218)',
    borderWidth: StyleSheet.hairlineWidth,
    flex: 1,
    flexGrow: 1,
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardthinner: {
    flex: 0,
    width: '48%'
  },
  cardinner: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 600,
    flex: 1,
  },
  place: {
    color: 'rgb(110, 114, 118)',
  },
  description: {
    fontSize: 16,
    fontWeight: 400,
  },
  favourite: {
    borderLeftColor: 'rgb(253, 211, 0)',
    borderLeftWidth: 10,
  },
  button: {
    backgroundColor: '#000',
    padding: 8,
    flex: 1
  },
  buttonpressed: {
    backgroundColor: '#666',
  },
  buttontext: {
    color: '#eee',
  },
  star :{
    position: 'absolute',
    right: 16,
    top: 16,
    color: '#dfbe06'
  }
});
