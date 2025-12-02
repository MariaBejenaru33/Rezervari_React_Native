import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState } from "react";
// Asigură-te că ai instalat acest pachet: npm install @react-native-async-storage/async-storage

// Cheia sub care vor fi stocate rezervările pe dispozitiv
const STORAGE_KEY = "reservations";

// Context
const ReservationContext = createContext();

// Hook custom pentru acces mai ușor
export const useReservations = () => useContext(ReservationContext);

// Provider
export function ReservationProvider({ children }) {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true); // O stare utilă pentru a ști când datele s-au încărcat

  // 1. Efectul de încărcare (Load data)
  // Rulează o singură dată la inițializarea Provider-ului pentru a încărca datele de pe disc.
  useEffect(() => {
    const loadReservations = async () => {
      try {
        const storedReservations = await AsyncStorage.getItem(STORAGE_KEY);
        if (storedReservations !== null) {
          // Dacă găsim date, le parse-ăm și le setăm în state
          setReservations(JSON.parse(storedReservations));
        }
      } catch (e) {
        console.error("Eroare la încărcarea rezervărilor din storage:", e);
      } finally {
        setLoading(false);
      }
    };
    loadReservations();
  }, []); // [] asigură că se rulează doar la montare

  // 2. Funcția de adăugare și salvare (Add and Save data)
  const addReservation = (reservation) => {
    // Funcție pentru a actualiza starea și a salva
    setReservations((prev) => {
      const newReservations = [...prev, reservation];

      // Salvează asincron pe disc
      try {
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newReservations));
      } catch (e) {
        console.error("Eroare la salvarea rezervării:", e);
      }

      return newReservations;
    });
  };

  return (
    <ReservationContext.Provider
      value={{ reservations, addReservation, loading }}
    >
      {/* Opțional: Poți afișa un ecran de loading cât timp se încarcă datele */}
      {/* {loading ? <Text>Se încarcă...</Text> : children} */}
      {children}
    </ReservationContext.Provider>
  );
}
