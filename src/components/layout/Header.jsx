// Importăm elementele de bază RN pentru UI, Image, și TouchableOpacity pentru link-uri
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// Importul imaginii locale trebuie să se schimbe pentru RN
// Presupunând că 'sf1.png' este plasat în 'assets/images'
// ⚠️ Nota: Calea relativă s-ar putea schimba în funcție de structura finală a proiectului RN.
const sfLogo = require("../../assets/images/sf1.png");

const styles = StyleSheet.create({
  // ... (Aici ar trebui să fie stilurile din secțiunea 1) ...
  container: {
    /* ... */
  },
  logoContainer: {
    /* ... */
  },
  logoImage: {
    /* ... */
  },
  logoText: {
    /* ... */
  },
  nav: {
    /* ... */
  },
  linkText: {
    /* ... */
  },
});

// Componenta Header trebuie să primească 'navigation' din React Navigation
export default function Header({ navigation }) {
  // Dacă 'navigation' nu este furnizat (de exemplu, dacă componenta este folosită
  // într-un loc fără context de navigare), ar putea fi necesară o verificare.

  return (
    // <header> devine <View>
    <View style={styles.container}>
      {/* Container Logo */}
      <View style={styles.logoContainer}>
        {/* <img> devine <Image> */}
        <Image
          source={sfLogo}
          alt="SalonFinder Logo"
          style={styles.logoImage}
        />
        {/* <h1> devine <Text> */}
        <Text style={styles.logoText}>SalonFinder</Text>
      </View>

      {/* Navigarea - <nav> devine <View> */}
      <View style={styles.nav}>
        {/* <Link to="/"> devine <TouchableOpacity onPress={() => navigation.navigate('ScreenName')}> */}
        <TouchableOpacity
          onPress={() => navigation.navigate("Saloane")}
          activeOpacity={0.7}
        >
          <Text style={styles.linkText}>Saloane</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate("Rezervari")}
          activeOpacity={0.7}
        >
          <Text style={styles.linkText}>Rezervări</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate("Despre")}
          activeOpacity={0.7}
        >
          <Text style={styles.linkText}>Despre</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
