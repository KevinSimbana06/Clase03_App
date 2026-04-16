import { ImageSourcePropType } from "react-native";

export interface Team {
    id:string;
    name:string;
    city:string;
    logo:ImageSourcePropType;
}

export const teams:Team[] = [
    {
        id:"1",
        name:"Barcelona SC",
        city:"Guayaquil",
        logo:require("../assets/images/BSC.jpg")
    },
    {
        id:"2",
        name:"LDU",
        city:"Quito",
        logo:require("../assets/images/LDU.jpg")
    },
    {
        id:"3",
        name:"Emelec",
        city:"Guayaquil",
        logo:require("../assets/images/Emelec.jpg")
    },
]