import { StyleSheet, Text, View, Button, ImageBackground, TouchableOpacity } from "react-native";
import { useRoute } from "@react-navigation/native";
import { useNavigation } from "@react-navigation/native";


export default function Inicio(){
    const navigation = useNavigation()

    const route = useRoute()
    const {name} = route.params || {}
    
    return(
<ImageBackground source={require("../images/ChatGPT Image 21 de mai. de 2026, 13_02_20.png")}
    style={{width: "100%", height:"100%", justifyContent: "center", alignItems: "center"}}
>

        <View style={styles.card}>
            <Text style={styles.texts}>Bem-vindo/a {name}</Text>
                    <TouchableOpacity onPress={() => navigation.navigate("Login")} style={styles.button}> 
                        <Text>Voltar para Login</Text>
                    </TouchableOpacity>
                    </View>

</ImageBackground>

            
        
    )
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        alignItems: "center",
        justifyContent: "flex-end"
    },

    button:{
    justifyContent: "center",
    alignItems: "center",
    width: 300,
    height: 80,
    borderRadius: 20,
    borderWidth: 0.2,
    borderColor: "#eee",
    borderBottomWidth: 8,
    marginVertical: 10, 
    shadowOffset: {width: 0, height: 3}, 
    shadowOpacity: 0.5, 
    shadowRadius: 3, 
    elevation: 5,
    backgroundColor: "#ffd900c0",
    borderColor: "#f0e68cce",
    shadowColor: "#b8870bd3",
    position: "relative",
    padding: 20
    },

    texts: {
        color: "#fff",
        width: 150,
        height: 60,
        fontSize: 20,
        fontWeight: "bold",
        fontStyle: "italic"
    }
})