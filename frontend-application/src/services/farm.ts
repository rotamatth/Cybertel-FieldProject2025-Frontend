import axios from "axios";
import { getValidToken } from '@/services/auth'
import { Entity } from "./entity_interface";

/**
 * Optional parameters for constructing a FarmData object.
 * All fields are optional to allow flexible initialization.
 */
interface FarmDataParams {
    /** Unique identifier of the farm */
    farm_uuid?: string;
    /** Name of the farm */
    name?: string;
    /** Latitude of the farm's location */
    latitude?: number;
    /** Longitude of the farm's location */
    longitude?: number;
}

/**
 * Represents a farm entity in the system.
 * 
 * @implements Entity interface, allowing creation via `createEntity()`.
 */
export class FarmData implements Entity {
    farm_uuid: string;
    name: string;
    latitude: number;
    longitude: number;

    /**
     * Constructs a new FarmData instance.
     * 
     * @param {FarmDataParams} [obj] Optional parameters to initialize the farm data.
     */
    public constructor();
    public constructor(obj?: FarmDataParams);
    public constructor(obj?: FarmDataParams){
        this.farm_uuid = obj?.farm_uuid ?? '';
        this.name = obj?.name ?? '';
        this.latitude = obj?.latitude ?? 0;
        this.longitude = obj?.longitude ?? 0;
    }

    /**
     * Prepares the body object for POST requests to the backend.
     * 
     * Excludes `farm_uuid` because the server generates it.
     * 
     * @returns {object} Object containing the name, latitude, and longitude.
     */
    bodyForPostRequest(): {} {
        return {
                    "name": this.name,
                    "latitude": this.latitude,
                    "longitude": this.longitude    
                }
    }

    /**
     * Creates the farm entity in the backend via a POST request.
     * 
     * 1. Prepares request body using `bodyForPostRequest()`.
     * 2. Adds Authorization header using the stored valid token.
     * 3. Returns the created farm data as a `FarmData` object.
     * 
     * @returns {Promise<Entity>} The created entity returned from the backend.
     * @throws {any} Throws if the POST request fails.
     */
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

/**
 * Fetches the list of all farms from the backend.
 * 
 * 1. Performs a GET request to `/farms` endpoint.
 * 2. Includes Authorization header with valid access token.
 * 3. Returns an array of `FarmData` objects.
 * 
 * @returns {Promise<Array<FarmData>>} Array of farm data objects.
 * @throws {any} Throws if the GET request fails.
 */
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