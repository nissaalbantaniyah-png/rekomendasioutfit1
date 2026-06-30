import { CameraView, useCameraPermissions } from "expo-camera";
import { router } from "expo-router";
import { useRef, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Scan() {
  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState(null);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={{ marginBottom: 20 }}>
          Aplikasi membutuhkan izin kamera
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={requestPermission}
        >
          <Text style={styles.buttonText}>Izinkan Kamera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      const result = await cameraRef.current.takePictureAsync();
      setPhoto(result);
    }
  };

  if (photo) {
    return (
      <View style={styles.container}>
        <Image
          source={{ uri: photo.uri }}
          style={styles.preview}
        />

        <TouchableOpacity
  style={styles.button}
  onPress={() => {
    router.push({
      pathname: "/hasil",
      params: {
        foto: photo.uri,
      },
    });
  }}
>
  <Text style={styles.buttonText}>👗 Rekomendasi Outfit</Text>
</TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#888" }]}
          onPress={() => setPhoto(null)}
        >
          <Text style={styles.buttonText}>📸 Ambil Lagi</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        ref={cameraRef}
        style={{ flex: 1 }}
        facing="back"
      />

      <TouchableOpacity
        style={styles.capture}
        onPress={takePicture}
      >
        <Text style={styles.captureText}>📸</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  preview: {
    width: 320,
    height: 450,
    borderRadius: 20,
    marginBottom: 25,
  },

  button: {
    backgroundColor: "#7C3AED",
    width: 220,
    padding: 15,
    borderRadius: 15,
    marginTop: 15,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },

  capture: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#7C3AED",
    justifyContent: "center",
    alignItems: "center",
  },

  captureText: {
    fontSize: 32,
    color: "#fff",
  },
});