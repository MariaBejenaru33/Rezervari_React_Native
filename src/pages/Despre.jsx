// Importăm elementele de bază RN și stilurile
import { ScrollView, Text, View } from "react-native";

// Lista de beneficii pentru a evita repetiția în cod
const benefitsList = [
  {
    icon: "💇‍♀️",
    text: "Găsești rapid saloane de top – totul într-un singur loc.",
    bold: true,
  },
  {
    icon: "📍",
    text: "Filtrare după oraș și servicii – vezi doar ce te interesează.",
    bold: true,
  },
  {
    icon: "🖼️",
    text: "Prezentare vizuală clară – imagini reale și ratinguri actualizate.",
    bold: true,
  },
  {
    icon: "⚡",
    text: "Rezervare în câteva secunde – fără așteptări sau telefoane.",
    bold: true,
  },
  {
    icon: "⭐",
    text: "Experiență modernă și intuitivă – rapidă și fluidă.",
    bold: true,
  },
  {
    icon: "❤️",
    text: "Ideal pentru persoane ocupate – economisești timp prețios.",
    bold: true,
  },
];

export default function Despre() {
  // Utilizăm <ScrollView> pentru a ne asigura că tot conținutul este vizibil pe mobil
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* H1 devine Text */}
      <Text style={styles.title}>Despre SalonFinder</Text>

      {/* P devine Text */}
      <Text style={styles.intro}>
        SalonFinder este o aplicație modernă creată pentru a simplifica procesul
        de rezervare la saloanele de înfrumusețare. Indiferent că ai nevoie de
        un tuns, un masaj, un tratament facial sau o programare rapidă la
        manichiură, platforma îți oferă acces instant la cele mai bune saloane
        din orașul tău.
      </Text>

      {/* DIV devine View */}
      <View style={styles.box}>
        {/* H2 devine Text */}
        <Text style={styles.subtitle}>Ce oferă aplicația?</Text>

        {/* Simularea listei cu Text */}
        <Text style={styles.text}>
          <Text>
            ✔️ O listă selectată de saloane cu imagini reale și informații
            clare.{"\n"}
          </Text>
          <Text>✔️ Filtre rapide după nume, oraș și servicii.{"\n"}</Text>
          <Text>✔️ Rezervări intuitive în câteva secunde.{"\n"}</Text>
          <Text>✔️ O experiență modernă, rapidă și plăcută.</Text>
        </Text>
      </View>

      <View style={styles.box}>
        <Text style={styles.subtitle}>De ce este o alegere excelentă?</Text>

        <Text style={styles.text}>
          SalonFinder elimină telefoanele, căutările lungi și programările
          dificile. Totul este centralizat într-un singur loc: servicii,
          imagini, ratinguri și disponibilitate. În loc să cauți prin zeci de
          pagini sau site-uri, găsești totul în câteva secunde — iar rezervarea
          se face cu un singur click.
        </Text>

        <Text style={[styles.text, styles.mtExtra]}>
          Scopul aplicației este să aducă simplitate acolo unde era nevoie: în
          programările la salon. Rapid, eficient și accesibil oricui.
        </Text>
      </View>

      {/* ----- SECTIUNEA NOUĂ (LISTĂ COMPLEXĂ) ----- */}
      <View style={styles.benefitsBox}>
        <Text style={styles.benefitsTitle}>
          De ce să folosești SalonFinder? ✨
        </Text>

        {/* UL/LI devine map-area datelor în View și Text */}
        {benefitsList.map((item, index) => (
          <View key={index} style={styles.listItemContainer}>
            {/* Emoticoana și Textul */}
            <Text style={{ fontSize: 24, marginRight: 8 }}>{item.icon}</Text>
            <Text style={styles.benefitsListItem}>
              <Text style={{ fontWeight: item.bold ? "700" : "400" }}>
                {item.text}
              </Text>
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
