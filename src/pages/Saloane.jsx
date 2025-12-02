import { useState } from "react";
import {
  Dimensions,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

// Pentru dropdown-ul de orașe, trebuie să folosiți componenta Picker
// instalabilă via: npm install @react-native-picker/picker
import { Picker } from "@react-native-picker/picker";

import ReservationModal from "../components/ReservationModal"; // Componentă migrată anterior
import SalonCard from "../components/SalonCard"; // Componentă migrată anterior
import salons from "../data/salons";

// Definirea stilurilor (copiate din secțiunea 1)
const screenWidth = Dimensions.get("window").width;

const styles = StyleSheet.create({
  // ... (Aici ar trebui să fie stilurile din secțiunea 1) ...
  pageContainer: {
    /* ... */
  },
  titlePage: {
    /* ... */
  },
  filtersContainer: {
    /* ... */
  },
  searchInput: {
    /* ... */
  },
  citySelect: {
    /* ... */
  },
  emptyMessage: {
    /* ... */
  },
  salonGridContainer: {
    /* ... */
  },
});

// Logica pentru numărul de coloane (simularea @media queries)
const getNumColumns = () => {
  if (screenWidth >= 1024) return 3;
  if (screenWidth >= 768) return 2;
  return 1;
};

// Componenta de Randare a Cardului (reutilizăm componenta migrată)
const renderSalon = ({ item, selectedCity, onReserve }) => (
  <View style={{ flex: 1, marginHorizontal: 12, marginBottom: 24 }}>
    <SalonCard salon={item} selectedCity={selectedCity} onReserve={onReserve} />
  </View>
);

export default function Saloane() {
  const [selectedSalon, setSelectedSalon] = useState(null);
  const [search, setSearch] = useState("");
  const [service, setService] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  // Extragerea orașelor
  const cities = Array.from(new Set(salons.flatMap((s) => s.city)));

  // Logica de filtrare (identică)
  const filteredSalons = salons.filter((s) => {
    const matchName = s.name.toLowerCase().includes(search.toLowerCase());
    const matchCity = selectedCity === "" || s.city.includes(selectedCity);
    const matchService =
      service === "" ||
      (s.services &&
        s.services.some((srv) =>
          srv.toLowerCase().includes(service.toLowerCase())
        ));
    return matchName && matchCity && matchService;
  });

  return (
    // Folosim View sau ScrollView (dacă conținutul ar fi mai lung)
    <View style={styles.pageContainer}>
      <Text style={styles.titlePage}>Saloane disponibile</Text>

      {/* FILTRE */}
      {/* ScrollView orizontal pentru filtre pe ecrane mici */}
      <ScrollView
        horizontal
        contentContainerStyle={styles.filtersContainer}
        showsHorizontalScrollIndicator={false}
      >
        <TextInput
          placeholder="Caută după nume..."
          value={search}
          onChangeText={setSearch} // Folosim onChangeText în loc de onChange
          style={styles.searchInput}
        />

        <TextInput
          placeholder="Caută un serviciu: tuns, masaj, manichiură..."
          value={service}
          onChangeText={setService}
          style={styles.searchInput}
        />

        {/* SELECT devine PICKER */}
        <View style={styles.citySelect}>
          <Picker
            selectedValue={selectedCity}
            onValueChange={(itemValue) => setSelectedCity(itemValue)}
            mode="dropdown" // Afișează dropdown nativ
            style={{ height: 40 }}
          >
            <Picker.Item label="Toate orașele" value="" />
            {cities.map((city) => (
              <Picker.Item key={city} label={city} value={city} />
            ))}
          </Picker>
        </View>
      </ScrollView>

      {/* LISTA DE SALOANE */}
      {filteredSalons.length === 0 ? (
        <Text style={styles.emptyMessage}>
          Nu există saloane care să corespundă filtrului.
        </Text>
      ) : (
        // FLATLIST înlocuiește GRID-ul
        <FlatList
          data={filteredSalons}
          keyExtractor={(item) => item.id.toString()}
          // ⚠️ Notă: Trebuie să folosim o cheie bazată pe numărul de coloane,
          // altfel RN nu știe când să re-randeze coloanele.
          key={getNumColumns()}
          numColumns={getNumColumns()}
          // Stiluri pentru a distribui coloanele și a asigura spațiere uniformă (flex: 1)
          columnWrapperStyle={{
            gap: 24, // Spațiul dintre coloane
          }}
          contentContainerStyle={styles.salonGridContainer}
          renderItem={({ item }) => (
            // Randăm SalonCard-ul migrat
            // Adăugăm flex: 1 pentru ca elementul din FlatList să ocupe spațiul corect
            <View style={{ flex: 1 }}>
              <SalonCard
                salon={item}
                selectedCity={selectedCity}
                onReserve={setSelectedSalon}
              />
            </View>
          )}
        />
      )}

      {/* MODALUL DE REZERVARE (migrat anterior) */}
      <ReservationModal
        salon={selectedSalon}
        onClose={() => setSelectedSalon(null)}
      />
    </View>
  );
}
