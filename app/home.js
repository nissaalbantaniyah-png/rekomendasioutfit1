import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>

      <Text style={styles.logo}>👗</Text>

      <Text style={styles.title}>NiaaOUTFIT</Text>

      <Text style={styles.welcome}>
        Selamat Datang
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/scan")}
      >
        <Text style={styles.buttonText}>📷 Scan Outfit</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/riwayat")}
      >
        <Text style={styles.buttonText}>🪪 Riwayat Scan</Text>
      </TouchableOpacity>


    

    </View>
  );
}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#F8F5FF",
justifyContent:"center",
padding:25
},

logo:{
fontSize:60,
textAlign:"center"
},

title:{
fontSize:30,
fontWeight:"bold",
textAlign:"center",
marginBottom:10,
color:"#6C63FF"
},

welcome:{
fontSize:20,
textAlign:"center",
marginBottom:40
},

button:{
backgroundColor:"#6C63FF",
padding:18,
borderRadius:15,
marginBottom:20
},

buttonText:{
color:"#fff",
fontSize:18,
textAlign:"center",
fontWeight:"bold"
}

});