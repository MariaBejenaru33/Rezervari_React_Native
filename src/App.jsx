// 1. Înlocuim React Router cu React Navigation
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Importăm Provider-ul pentru starea globală (migrat anterior)
import { ReservationProvider } from "./context/ReservationContext";

// Importăm Paginile (migrare completă sau parțială)
import Despre from "./pages/Despre";
import Rezervari from "./pages/Rezervari";
import Saloane from "./pages/Saloane";
// ⚠️ ATENȚIE: Header și Footer NU sunt componente de ecran în RN, ci sunt
// de obicei integrate în layout-ul Navigatorului sau în fiecare ecran.
// Vom folosi Footer, dar vom lăsa Header-ul la latitudinea Navigatorului.
import Footer from "./components/layout/Footer";

// Inițializăm Stack Navigator
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    // 2. Înregistrăm Provider-ul în jurul întregii aplicații
    <ReservationProvider>
      {/* 3. NavigationContainer este echivalentul <Router> */}
      <NavigationContainer>
        {/* 4. Navigatorul definește grupul de ecrane */}
        <Stack.Navigator
          initialRouteName="Saloane"
          // Stiluri care ascund header-ul automat al Navigatorului.
          // Vom folosi un Header custom.
          screenOptions={{
            headerShown: false,
          }}
        >
          {/* 5. <Route path="/" element={<Saloane />} /> devine <Stack.Screen name="Nume" component={Componenta} /> */}
          <Stack.Screen name="Saloane" component={Saloane} />
          <Stack.Screen name="Rezervari" component={Rezervari} />
          <Stack.Screen name="Despre" component={Despre} />
        </Stack.Navigator>

        {/* 6. Footer-ul va fi poziționat sub Navigator (persistent pe toate ecranele) */}
        <Footer />
      </NavigationContainer>
    </ReservationProvider>
  );
}

// În React Native, nu avem .app-content care să gestioneze vizualizarea.
// Fiecare ecran (Saloane, Rezervari, Despre) își va gestiona propriul layout
// folosind flex: 1 pentru a ocupa spațiul.
// Dacă ați fi vrut ca Footer-ul să fie rulabil cu conținutul,
// trebuia integrat în fiecare pagină (Saloane, Rezervari, Despre).
