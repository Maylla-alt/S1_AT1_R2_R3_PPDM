import { StyleSheet} from "react-native"

export const stylesLogin = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  button: {
    justifyContent: "center",
    alignItems: "center",
    width: 300,
    height: 80,
    borderRadius: 30,
    borderWidth: 0.2,
    borderColor: "#eee",
    borderBottomWidth: 8,
    marginVertical: 10, 
    shadowOffset: {width: 0, height: 3}, 
    shadowOpacity: 0.5, 
    shadowRadius: 3, 
    elevation: 5
},
    login: {
        backgroundColor: "#c814ffff",
        borderColor: "#7f0ab5ff",
        shadowColor: "#360070ff",
        position: "relative",
        padding: 20,
        
    },
  card:{
    alignItems: "center",
    justifyContent: "center",
    height: "30%",
    position: "relative",
    width: "10%",
    color: "#ffffffca",
    borderRadius: 15
  },
  container_items:{
    height: "50%",
    width: "100%",
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffffe7",
    borderRadius: 15
  },
  scripts: {
    height: 70,
    width: 300,
    position: "relative",
    textAlign: "left"
  },
  title:{
    width: 300,
    height: 100,
    fontStyle: "italic",
    fontSize: 40,
    color: "#5304a7ff",
    alignItems: "center",
    justifyContent: "center"
  }
});