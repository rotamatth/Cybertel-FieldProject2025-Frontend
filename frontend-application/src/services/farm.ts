import axios from "axios";
import { getValidToken } from '@/services/auth'
import { Entity } from "./entity_interface";

export class FarmData implements Entity {
    farm_uuid: string;
    name: string;
    latitude: number;
    longitude: number;

    public constructor(farm_uuid: string, name: string, latitude: number, longitude: number){
        this.farm_uuid = farm_uuid;
        this.name = name;
        this.latitude = latitude;
        this.longitude = longitude;
    }

    async createEntity(): Promise<Entity> {
        let response = await axios
            .post(
                `${import.meta.env.VITE_BACKEND_URL}/farms`, 
                this,
                {
                    headers: {
                        'Authorization': `Bearer ${await getValidToken()}`
                    },

                }
            )
        let data: FarmData = response.data
        return data
    }
}

export async function getFarmList(): Promise<Array<FarmData>> {
    let response = await 
        axios.get(
            `${import.meta.env.VITE_BACKEND_URL}/farms`,
            {
                headers:{
                    'Authorization': `Bearer ${await getValidToken()}`
                }
            })
    let farmData: Array<FarmData> = response.data
    return farmData
}