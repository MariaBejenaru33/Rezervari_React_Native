import { useEffect, useState } from "react";
import { Modal, Text, TextInput, TouchableOpacity, View } from "react-native";
// ⚠️ ATENȚIE: Importul din context trebuie adaptat la structura RN
import emailjs from "@emailjs/browser"; // ⚠️ ATENȚIE: emailjs este pentru web!
import { useReservations } from "../context/ReservationContext";

// Folosim stilurile definite mai sus
// (Le-am pus deocamdată direct în fișier pentru simplitate)
// Puteți folosi codul 'modalStyles' de mai sus

export default function ReservationModal({ salon, onClose }) {
  // --- STATE-URILE RĂMÂN IDENTICE ---
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [email, setEmail] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  // -----------------------------------

  const { addReservation } = useReservations();

  useEffect(() => {
    if (salon) {
      setShowModal(true);
      setConfirmed(false);
      setSelectedCity(salon.city[0] || ""); // Setăm primul oraș ca default
      setEmail("");
      setDate("");
      setTime("");
    } else {
      // Când 'salon' devine null, închidem modalul
      setShowModal(false);
    }
  }, [salon]);

  // Nu mai avem 'if (!salon) return null;' aici,
  // deoarece componenta <Modal> din RN gestionează vizibilitatea

  const handleSubmit = async () => {
    // ⚠️ ATENȚIE: Nu mai avem e.preventDefault()

    // Validare simplă
    if (!selectedCity || !date || !time || !email) {
      alert("Vă rugăm completați toate câmpurile!");
      return;
    }

    // salvare internă
    addReservation({
      salonId: salon.id,
      name: salon.name,
      city: selectedCity,
      date,
      time,
      email,
    });

    // ➕ TRIMITERE EMAIL CU EMAILJS
    // ⚠️ ATENȚIE MAJORĂ: emailjs este o bibliotecă web care se bazează pe DOM (browser).
    // Deși poate funcționa pe anumite platforme, este mai sigur să:
    // 1. Mutăm logica de email pe un backend (Node/Express, Firebase Functions, etc.)
    //    și să apelăm acel endpoint din RN.
    // 2. Sau să căutăm o alternativă nativă sau un pachet RN specific.

    try {
      await emailjs.send(
        "service_h6e4sxz", // SERVICE ID
        "template_4cnvq9l", // TEMPLATE ID
        {
          to_email: email,
          salon_name: salon.name,
          city: selectedCity,
          date: date,
          time: time,
        },
        "6N-JLSkSoMv-ilrUj" // PUBLIC KEY
      );
      console.log("Email trimis!");
    } catch (error) {
      // Lăsăm logica, dar rețineți că poate eșua în mediul nativ!
      console.error("Eroare la trimiterea emailului:", error);
    }

    setConfirmed(true);

    setTimeout(() => {
      onClose();
    }, 1500);
  };

  // Utilizăm componenta <Modal> din React Native
  return (
    <Modal
      visible={showModal} // Controlează deschiderea/închiderea modalului
      transparent={true} // Face fundalul semitransparent
      animationType="slide" // Tipul de animație la apariție/dispariție
      onRequestClose={onClose} // Funcție apelată pe Android când se apasă butonul 'back'
    >
      <View style={modalStyles.overlay}>
        <View style={modalStyles.content}>
          {!confirmed ? (
            // FORMULARUL
            <View>
              <Text style={modalStyles.title}>
                Rezervare la{" "}
                <Text style={{ color: "#ee6983" }}>
                  {salon?.name || "Salon"}
                </Text>
              </Text>

              {/* Oraș */}
              <View style={modalStyles.field}>
                <Text style={modalStyles.label}>Alege orașul:</Text>
                {/* ⚠️ Nu există <select> nativ. Se folosește componenta Picker 
                   (aici simplificată la un TextInput/Picker simplu) */}
                <TextInput
                  value={selectedCity}
                  onChangeText={setSelectedCity}
                  style={modalStyles.input}
                  placeholder="Alege orașul..."
                />
                {/* Pentru a implementa corect un dropdown:
                  Trebuie să folosiți pachetul @react-native-picker/picker 
                  și să iterați peste salon.city.
                */}
              </View>

              {/* Data și Ora - Folosim TextInput, dar în realitate sunt necesare Native Date Pickers */}
              <View style={modalStyles.field}>
                <Text style={modalStyles.label}>Data:</Text>
                <TextInput
                  value={date}
                  onChangeText={setDate}
                  style={modalStyles.input}
                  placeholder="YYYY-MM-DD"
                  // În producție ați folosi un date picker nativ (e.g. @react-native-community/datetimepicker)
                />
              </View>

              <View style={modalStyles.field}>
                <Text style={modalStyles.label}>Ora:</Text>
                <TextInput
                  value={time}
                  onChangeText={setTime}
                  style={modalStyles.input}
                  placeholder="HH:MM"
                  // Similar, ați folosi un time picker nativ
                />
              </View>

              {/* Email */}
              <View style={modalStyles.field}>
                <Text style={modalStyles.label}>Email:</Text>
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  style={modalStyles.input}
                  placeholder="exemplu@domeniu.com"
                  keyboardType="email-address"
                />
              </View>

              {/* Butoane */}
              <View style={modalStyles.buttonContainer}>
                <TouchableOpacity
                  onPress={onClose}
                  style={modalStyles.btnCancel}
                >
                  <Text style={modalStyles.btnCancelText}>Anulează</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={handleSubmit}
                  style={modalStyles.btnConfirm}
                >
                  <Text style={modalStyles.btnConfirmText}>
                    Confirmă rezervarea
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            // ECRAMUL DE CONFIRMARE
            <View style={modalStyles.confirmWrapper}>
              <View style={modalStyles.checkmarkCircle}>
                <Text style={modalStyles.checkmark}>✓</Text>
              </View>
              <Text style={modalStyles.confirmMessage}>
                Rezervarea a fost trimisă!
              </Text>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}

// Trebuie să exportați stilurile pentru a le folosi în alte fișiere, dacă doriți
// export const ReservationModalStyles = modalStyles;
