import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Hasil() {

  const { foto } = useLocalSearchParams();


  // Nanti data ini akan berasal dari hasil AI
  const hasil = {
    wajah: "Oval",
    kulit: "Sawo Matang",
    undertone: "Warm (Kuning)",
    body: "Pear Shape",
    gender: "Perempuan",
    akurasi: "96%",
    style: "Casual Korean Style",
    warna: [
      "Putih",
      "Cream",
      "Navy",
      "Coklat",
      "Olive",
      "Maroon",
    ],
  };

  const simpanRiwayat = async () => {
  try {
    const data = {
      tanggal: new Date().toLocaleString(),
      foto: foto,
      style: hasil.style,
      kulit: hasil.kulit,
      wajah: hasil.wajah,
    };

    const lama = await AsyncStorage.getItem("riwayat");
    let riwayat = lama ? JSON.parse(lama) : [];

    riwayat.unshift(data);

    await AsyncStorage.setItem(
      "riwayat",
      JSON.stringify(riwayat)
    );
  } catch (e) {
    console.log(e);
  }
};

useEffect(() => {
  if (foto) {
    simpanRiwayat();
  }
}, [foto]);

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.title}>
        Hasil Analisis 
      </Text>

      {/* Foto User */}

      <View style={styles.card}>
  <Text style={styles.subTitle}>Foto Kamu</Text>

  {foto ? (
    <Image
      source={{ uri: foto }}
      style={styles.foto}
    />
  ) : (
    <Text style={{ textAlign: "center" }}>
      Belum ada foto yang dipindai.
    </Text>
  )}
</View>

      {/* Hasil Analisis */}

      <View style={styles.card}>

        <Text style={styles.subTitle}>
          Hasil Analisis
        </Text>

        <Text style={styles.info}>👤 Bentuk Wajah : {hasil.wajah}</Text>
        <Text style={styles.info}>🎨 Warna Kulit : {hasil.kulit}</Text>
        <Text style={styles.info}>✨ Undertone : {hasil.undertone}</Text>
        <Text style={styles.info}>🧍 Body Type : {hasil.body}</Text>
        <Text style={styles.info}>♀ Gender : {hasil.gender}</Text>
        <Text style={styles.info}>🎯 Akurasi : {hasil.akurasi}</Text>

      </View>

      {/* Warna */}

      <View style={styles.card}>
        <Text style={styles.subTitle}>
          Warna yang Direkomendasikan
        </Text>

        <Text style={styles.desc}>
          {hasil.warna.join(" • ")}
        </Text>
      </View>

      {/* Style */}

      <View style={styles.card}>

        <Text style={styles.subTitle}>
          Style yang Cocok
        </Text>

        <Text style={styles.style}>
          💜 {hasil.style}
        </Text>

        <Text style={styles.desc}>
          Style ini cocok untuk aktivitas kuliah, nongkrong,
          bekerja maupun jalan santai.
        </Text>

      </View>

      {/* Outfit */}

      <Text style={styles.title2}>
        Rekomendasi Outfit
      </Text>

      {/* Outfit 1 */}

      <Image
        source={require("../assets/images/outfit1.jpeg")}
        style={styles.image}
      />

      <Image
        source={require("../assets/images/outfit2.jpeg")}
        style={styles.image}
      />

      <Text style={styles.nama}>
        Casual Style
      </Text>

      <Text style={styles.desc}>
        ✔ Oversize Shirt Putih{"\n"}
        ✔ Straight Jeans{"\n"}
        ✔ Sneakers Putih{"\n"}
        ✔ Tote Bag Cream{"\n\n"}

        Sangat cocok untuk warna kulit sawo matang
        dengan undertone warm.
      </Text>

      {/* Outfit 2 */}

      <Image
        source={require("../assets/images/outfit3.jpeg")}
        style={styles.image}
      />

      <Image
        source={require("../assets/images/outfit4.jpeg")}
        style={styles.image}
      />

      <Text style={styles.nama}>
        Korean Style
      </Text>

      <Text style={styles.desc}>
        ✔ Blazer Cream{"\n"}
        ✔ Inner Putih{"\n"}
        ✔ Celana Kulot{"\n"}
        ✔ Loafers Coklat{"\n\n"}

        Cocok dipakai saat kuliah,
        nongkrong ataupun bekerja.
      </Text>

      {/* Outfit 3 */}

      <Image
        source={require("../assets/images/outfit5.jpeg")}
        style={styles.image}
      />

      <Image
        source={require("../assets/images/outfit6.jpeg")}
        style={styles.image}
      />

      <Text style={styles.nama}>
        Formal Style
      </Text>

      <Text style={styles.desc}>
        ✔ Long Dress Navy{"\n"}
        ✔ Hijab Cream{"\n"}
        ✔ Flat Shoes Putih{"\n"}
        ✔ Mini Bag Putih{"\n\n"}

        Sangat cocok digunakan untuk
        presentasi, seminar dan acara resmi.
      </Text>

      {/* Tips AI */}

      <View style={styles.card}>

        <Text style={styles.subTitle}>
          Tips AI
        </Text>

        <Text style={styles.desc}>
          ✔ Gunakan warna putih, cream, navy, olive dan pastel agar wajah terlihat lebih cerah.
        </Text>

        <Text style={styles.desc}>
          ✔ Hindari warna neon karena membuat kulit terlihat kusam.
        </Text>

        <Text style={styles.desc}>
          ✔ Style Casual Korean sangat cocok untuk bentuk wajah oval dan warna kulit sawo matang.
        </Text>

      </View>
      

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F7F4FF",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#6A0DAD",
  },

  title2: {
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 20,
    color: "#6A0DAD",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 15,
    marginBottom: 20,
    elevation: 4,
  },

  subTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#6A0DAD",
    marginBottom: 10,
  },

  foto: {
    width: 180,
    height: 220,
    alignSelf: "center",
    borderRadius: 20,
  },

  image: {
    width: "100%",
    height: 260,
    borderRadius: 20,
    marginBottom: 10,
  },

  nama: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
    color: "#333",
  },

  desc: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
    lineHeight: 24,
  },

  info: {
    fontSize: 16,
    marginBottom: 8,
    color: "#333",
  },

  style: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#6A0DAD",
    marginBottom: 10,
  },

});