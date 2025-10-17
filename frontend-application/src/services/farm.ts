import axios from "axios";
import { getValidToken } from '@/services/auth'
import { Entity } from "./entity_interface";

// Defines optional constructor parameters for flexibility
interface FarmDataParams {
    farm_uuid?: string;
    name?: string;
    latitude?: number;
    longitude?: number;
}

// Implements the Entity interface to provide createEntity()
export class FarmData implements Entity {
    farm_uuid: string;
    name: string;
    latitude: number;
    longitude: number;

    // Multiple constructor declarations (TypeScript only allows one actual implementation)
    public constructor();
    public constructor(obj?: FarmDataParams);
    public constructor(obj?: FarmDataParams){
        this.farm_uuid = obj?.farm_uuid ?? '';
        this.name = obj?.name ?? '';
        this.latitude = obj?.latitude ?? 0;
        this.longitude = obj?.longitude ?? 0;
    }

    // Prepare request body for POST requests (exclude unnecessary fields)
    bodyForPostRequest(): {} {
        return {
                    "name": this.name,
                    "latitude": this.latitude,
                    "longitude": this.longitude    
                }
    }

    async createEntity(): Promise<Entity> {
        let response = await axios
            .post(
                `${import.meta.env.VITE_BACKEND_URL}/farms`, 
                this.bodyForPostRequest(),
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

// Helper function to fetch all farms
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