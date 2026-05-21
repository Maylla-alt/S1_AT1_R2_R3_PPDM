import { StyleSheet, Text, View, Button, ImageBackground, TouchableOpacity, TextInput, Alert } from "react-native";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";

export default function Cadastrar(){
    const navigation = useNavigation();
        const [nome, setNome] = useState("")
        const [email, setEmail] = useState("")
        const [senha, setSenha] = useState("")

    
    return(
        <ImageBackground source={require("../images/1fc71130-c4c4-4e59-aac4-e09ed2b08c0f.png")}
        style={{width: "100%", height: "100%", alignItems: "center", justifyContent: "center"}}
        >

            <View style={styles.texts}>
                <Text style={styles.cumprimento}>Cadastre-se</Text>
                        <TextInput style={styles.scripts}
                    placeholder='Digite seu nome'
                    value={nome} 
                    onChangeText={(value) => setNome(value)}/>
            
                    <TextInput style={styles.scripts}
                    placeholder='Digite seu email'
                    keyboarType='email-addres'
                    value={email}
                    onChangeText={(value) => setEmail(value)}
                />
            
                <TextInput style={styles.scripts}
                placeholder='Digite sua senha'
                secureTextEntry={true}
                placeholderTextColor="black"
                value={senha}
                onChangeText={(value) => setSenha(value)}
                />
            </View>

            <View style={styles.card}>
                        <TouchableOpacity onPress={() => navigation.navigate("Inicio", {name: nome})} style={styles.Button}> 
                            <Text>Cadastrar-se</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => navigation.navigate("Login")} style={styles.Button}> 
                            <Text>Ir para Login</Text>
                        </TouchableOpacity>
                        </View>

        </ImageBackground>
            
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center"
    },

    Button: {
        justifyContent: "center",
    alignItems: "center",
    width: 200,
    height: 50,
    borderRadius: 30,
    borderWidth: 0.2,
    borderColor: "#eee",
    borderBottomWidth: 8,
    marginVertical: 10, 
    shadowOffset: {width: 0, height: 3}, 
    shadowOpacity: 0.5, 
    shadowRadius: 3, 
    elevation: 5,
    backgroundColor: "#f8d746ff",
        borderColor: "#c4cb03ff",
        shadowColor: "#8c7400ff",
        position: "relative",
        padding: 20,
    },

    scripts: {
    height: 60,
    width: 300,
    position: "relative",
    textAlign: "left",
    backgroundColor: "#f6f893b4",
    borderColor: "#ddf45cff",
    shadowColor: "#d0b012ff",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center"
    },

    texts:{
        gap: 15
    },

    cumprimento: {
        width: 300,
        height: 100,
        color: 	"#cd9908ff",
        fontSize: 40,
        fontStyle: "italic",
        fontWeight: "bold"
    }
})