import { Pressable, View, Text, StyleSheet } from "react-native";
import { szinek, tavolsag, betumeret } from "./theme";

export default function Gomb({cim, onPress, tipus='elsodleges', style}){
  return(
    <View>
      <Pressable onPress={onPress} style={[styles[tipus], style]}>
        <Text style={[tavolsag.m,betumeret.normal, styles.szoveg]}>
          {cim}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  elsodleges: {
    backgroundColor: szinek.elsodleges,
  },
  masodlagos: {
    backgroundColor: szinek.masodlagos
  },
  veszelyes: {
    backgroundColor: szinek.veszelyes
  },
  szoveg: {
    color: szinek.szoveg
  },
  tavolsag: {
    gap: tavolsag.m
  },
  betumeret: {
    fontSize: betumeret.normal
  }
})
