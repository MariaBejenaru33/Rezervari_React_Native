import { StyleSheet, Text, View } from "react-native";

const styles = StyleSheet.create({
  // ... (Stilurile din secțiunea 1) ...
  container: {
    /* ... */
  },
  content: {
    /* ... */
  },
});

export default function Footer() {
  return (
    // <footer> devine <View>
    <View style={styles.container}>
      {/* <div> devine <View> */}
      <View style={styles.content}>
        {/* Textul trebuie încapsulat în <Text> */}
        <Text style={{ textAlign: "center", color: "#000", fontSize: 14 }}>
          © {new Date().getFullYear()} SalonFinder. Toate drepturile rezervate.
        </Text>
      </View>
    </View>
  );
}
