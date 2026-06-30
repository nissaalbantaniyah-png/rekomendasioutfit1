import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function Riwayat() {

  const [riwayat, setRiwayat] = useState([]);

  useEffect(() => {
    loadRiwayat();
  }, []);

  const loadRiwayat = async () => {
    try {
      const data = await AsyncStorage.getItem("riwayat");

      if (data) {
        setRiwayat(JSON.parse(data));
      }
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Riwayat Scan
      </Text>

      {riwayat.length === 0 ? (
        <Text style={styles.kosong}>
          Belum ada riwayat scan.
        </Text>
      ) : (
        <FlatList
          data={riwayat}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>

              {item.foto ? (
                <Image
                  source={{ uri: item.foto }}
                  style={styles.image}
                />
              ) : null}

              <Text style={styles.text}>
                📅 {item.tanggal}
              </Text>

              <Text style={styles.text}>
                👤 Wajah : {item.wajah}
              </Text>

              <Text style={styles.text}>
                🎨 Kulit : {item.kulit}
              </Text>

              <Text style={styles.text}>
                👗 Style : {item.style}
              </Text>

            </View>
          )}
        />
      )}

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F7F4FF",
    padding: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#6A0DAD",
    textAlign: "center",
    marginBottom: 20,
  },

  kosong: {
    textAlign: "center",
    fontSize: 18,
    marginTop: 40,
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 4,
  },

  image: {
    width: "100%",
    height: 250,
    borderRadius: 15,
    marginBottom: 10,
  },

  text: {
    fontSize: 16,
    marginBottom: 6,
  },

});