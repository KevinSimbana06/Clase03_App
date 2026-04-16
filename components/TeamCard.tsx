import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Team } from "../data/teams";

interface Props{
    team:Team;
}


export default function TeanCard({team}:Props){
    const router = useRouter();

    return(
        <TouchableOpacity
        style={styles.card}
        onPress={() => router.push(`/team/${team.id}`)}
        >
            <Image source={team.logo} style={styles.logo} resizeMode="contain" />
            <View>
                <Text style={styles.name}>{team.name}</Text>
                <Text style={styles.city}>{team.city}</Text>
            </View>
        </TouchableOpacity>

    );
}

const styles = StyleSheet.create({
    card:{
        flexDirection:"row",
        alignItems:"center",
        backgroundColor:"#fff",
        margin:10,
        borderRadius:12,
        padding:12,
        elevation:3,
    },
    logo:{
        width:60,
        height:60,
        marginRight:14,
    },
    name:{
        fontSize:16,
        fontWeight:"bold",
        color:"#0e0b0b",
    },
    city:{
        fontSize:13,
        color:"#666",
        marginTop:4,

    }
})