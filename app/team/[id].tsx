import { Stack, useLocalSearchParams } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import { teams } from "../../data/teams";

export default function TeamDetailScreen(){

    const {id} = useLocalSearchParams<{id:string}>();

    const team = teams.find((t)=> t.id===id);

    if(!team){
        return(
            <View style={styles.center}>
                <Text>Equipo no encontrado</Text>
            </View>
        );
    }

    return(
        <View>
            <Stack.Screen options={{ title: team.name}}/>
            <Image source={team.logo} style={styles.logo} resizeMode="contain"/>
            <Text style={styles.name}>{team.name}</Text>
            <Text style={styles.city}>{team.city}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems:"center",
        justifyContent:"center",
        backgroundColor:"#f0f4f8",
    },
    center:{
        flex:1,
        alignItems:"center",
        justifyContent:"center",
    },
    logo:{
       width:150,
       height:150,
       marginBottom:20, 
    },
    name:{
        fontSize:26,
        fontWeight:"bold",
        color:"#1a1a2e",
        marginBottom:8,
    },
    city:{
        fontSize:16,
        color:"#666",
    }
});