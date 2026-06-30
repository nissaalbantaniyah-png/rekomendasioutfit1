import { router } from "expo-router";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Login() {
  return (
    <View style={styles.container}>

      <Text style={styles.logo}>👗 OutfitAI</Text>

      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/home")}
      >
        <Text style={styles.buttonText}>LOGIN</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push("/register")}
      >
        <Text style={styles.link}>
          Belum punya akun? Daftar
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:"center",
    padding:30,
    backgroundColor:"#F5F3FF"
  },

  logo:{
    fontSize:45,
    textAlign:"center",
    marginBottom:10
  },

  title:{
    fontSize:30,
    fontWeight:"bold",
    textAlign:"center",
    marginBottom:35,
    color:"#6D28D9"
  },

  input:{
    backgroundColor:"#fff",
    padding:15,
    borderRadius:12,
    marginBottom:20
  },

  button:{
    backgroundColor:"#7C3AED",
    padding:15,
    borderRadius:12
  },

  buttonText:{
    color:"#fff",
    textAlign:"center",
    fontWeight:"bold",
    fontSize:18
  },

  link:{
    textAlign:"center",
    marginTop:20,
    color:"#7C3AED"
  }
});