import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// Importăm sau definim stilurile transformate anterior
// Presupunând că exportați stilurile sub numele 'salonCardStyles'

const salonCardStyles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 8, // 0.5rem
    overflow: "hidden",
    // Shadow (iOS)
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    // Elevation (Android)
    elevation: 4,
    marginVertical: 10, // Adaugă spațiu vertical între carduri în grilă
  },

  image: {
    width: "100%",
    height: 192, // 12rem
    resizeMode: "cover",
  },

  content: {
    padding: 16, // 1rem
    backgroundColor: "#fcf5ee",
  },

  title: {
    fontWeight: "800",
    color: "#850e35",
    fontSize: 18, // Am adăugat o dimensiune implicită pentru titlu
  },

  description: {
    color: "#000",
    marginTop: 4, // 0.25rem
  },

  city: {
    color: "#000",
    marginTop: 8, // 0.5rem
  },

  rating: {
    fontWeight: "700",
    color: "#850e35",
    marginTop: 4,
  },

  button: {
    marginTop: 12, // 0.75rem
    backgroundColor: "#ee6983",
    paddingVertical: 8, // 0.5rem
    paddingHorizontal: 16, // 1rem
    borderRadius: 6, // 0.375rem
    alignItems: "center", // Centrează textul orizontal în buton
  },

  buttonText: {
    color: "white",
    fontWeight: "700",
  },
});

export default function SalonCard({ salon, selectedCity, onReserve }) {
  // Logica de rezervare, identică cu cea din React web
  const handleReserve = () => {
    onReserve({
      ...salon,
      selectedCity: selectedCity || salon.city[0],
    });
  };

  return (
    // 1. <div> devine <View>
    <View style={salonCardStyles.card}>
      {/* 2. <img> devine <Image> și sursa este diferită */}
      <Image
        // Sursa de imagine dintr-un URL necesită obiectul { uri: ... }
        source={{ uri: salon.image }}
        style={salonCardStyles.image}
        accessibilityLabel={salon.name} // echivalentul alt
      />

      <View style={salonCardStyles.content}>
        {/* 3. <h2>/ <p> devine <Text> */}
        <Text style={salonCardStyles.title}>{salon.name}</Text>
        <Text style={salonCardStyles.description}>{salon.description}</Text>
        <Text style={salonCardStyles.city}>Orașe: {salon.city.join(", ")}</Text>
        <Text style={salonCardStyles.rating}>Rating: {salon.rating} ⭐</Text>

        {/* 4. <button> devine <TouchableOpacity> (pentru efect de apăsare) */}
        <TouchableOpacity
          onPress={handleReserve}
          style={salonCardStyles.button}
          activeOpacity={0.7} // Controlăm cât de mult se "micșorează" butonul
        >
          {/* 5. Textul din buton TREBUIE încapsulat în <Text> */}
          <Text style={salonCardStyles.buttonText}>Rezervă</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
