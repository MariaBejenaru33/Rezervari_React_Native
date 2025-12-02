// Importăm componentele de bază RN (View, Text) și FlatList
import { Dimensions, FlatList, StyleSheet, Text, View } from "react-native";
// Asigură-te că folosești useReservations din fișierul TĂU, care a fost migrat
import { useReservations } from "../context/ReservationContext";

// Definirea stilurilor convertite (copiate din secțiunea 1)
const screenWidth = Dimensions.get("window").width;

const styles = StyleSheet.create({
  // ... (Aici ar trebui să fie stilurile din secțiunea 1) ...
  pageContainer: {
    /* ... */
  },
  title: {
    /* ... */
  },
  emptyText: {
    /* ... */
  },
  card: {
    /* ... */
  },
  cardTitle: {
    /* ... */
  },
  cardCity: {
    /* ... */
  },
  cardDetail: {
    /* ... */
  },
});

// Componenta de Randare a Cardului (Item-ul)
const renderReservation = ({ item }) => (
  <View style={styles.card}>
    <Text style={styles.cardTitle}>{item.name}</Text>
    <Text style={styles.cardCity}>Oraș: {item.city}</Text>
    <Text style={styles.cardDetail}>Data: {item.date}</Text>
    <Text style={styles.cardDetail}>Ora: {item.time}</Text>
  </View>
);

export default function Rezervari() {
  const { reservations } = useReservations();

  // Logica pentru numărul de coloane (Simularea @media queries din CSS)
  // Dacă ecranul este mai mare de 1024 (sau o valoare mare), afișăm 3 coloane.
  // Dacă ecranul este mai mare de 768, afișăm 2 coloane. Altfel, 1 coloană.
  const getNumColumns = () => {
    if (screenWidth >= 1024) return 3;
    if (screenWidth >= 768) return 2;
    return 1;
  };

  return (
    // Folosim View pentru a încapsula pagina
    <View style={styles.pageContainer}>
      <Text style={styles.title}>Rezervările mele</Text>

      {reservations.length === 0 ? (
        // Text de gol
        <Text style={styles.emptyText}>Nu ai făcut nicio rezervare încă.</Text>
      ) : (
        // FLATLIST înlocuiește GRID-ul
        <FlatList
          data={reservations}
          renderItem={renderReservation}
          keyExtractor={(item, index) => index.toString()}
          numColumns={getNumColumns()} // ✨ Aici simulăm CSS Grid-ul responsiv
          columnWrapperStyle={{
            gap: 24, // Adaugă spațiu între coloane (simulează gap-ul)
          }}
          contentContainerStyle={{
            gap: 24, // Adaugă spațiu între rânduri (simulează gap-ul)
          }}
        />
      )}
    </View>
  );
}
