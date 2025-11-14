import axios, { AxiosError } from "axios";
import { getValidToken } from '@/services/auth'
import { Entity } from "./entity_interface";
import { developmentLogs, errorHandler, ErrorMessageHandler } from "./errors";
import { successToast } from "./toast";

/**
 * Optional parameters for constructing a FarmData object.
 * All fields are optional to allow flexible initialization.
 */
interface FarmDataParams {
    /** Unique identifier of the farm */
    farmUuid?: string;
    /** Name of the farm */
    farmName?: string;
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
export class FarmData implements Entity, ErrorMessageHandler {
    farmUuid: string;
    farmName: string;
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
        this.farmUuid = obj?.farmUuid ?? '';
        this.farmName = obj?.farmName ?? '';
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
        if(this.farmName === null || this.farmName === ""){
            throw new Error("Il nome della fattoria non può essere vuoto")
        }
        return {
                    "farmName": this.farmName,
                    "latitude": this.latitude,
                    "longitude": this.longitude    
                }
    }

    getErrorMessage(error: AxiosError): string {
        if (error.response?.status === 404) {
            return "Fattoria non trovata.";
        } else if (error.response?.status === 400) {
            return "Richiesta non valida.";
        } else if (error.response?.status === 500) {
            return "Errore del server. Riprova più tardi.";
        } else if (error.message.includes("Network Error")) {
            return "Errore di rete. Controlla la connessione.";
        }
        return "Si è verificato un errore imprevisto.";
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
    async createEntity(): Promise<boolean> {
        try{
            let response = await axios
                .post(
                    `${import.meta.env.VITE_BACKEND_URL}/users/farms`, 
                    this.bodyForPostRequest(),
                    {
                        headers: {
                            'Authorization': `Bearer ${await getValidToken()}`
                        },

                    }
                )
            await successToast('Nuova fattoria creata!')
            return true
        } catch(error) {
            await errorHandler(error as AxiosError, this);
            return false
        }
    }

    async deleteFarm(){
        try{
            await 
                axios.delete(
                    `${import.meta.env.VITE_BACKEND_URL}/users/farms/${this.farmUuid}`,
                    {
                        headers:{
                            'Authorization': `Bearer ${await getValidToken()}`
                        }
                    })
            await successToast('Fattoria cancellata correttamente!')
        } catch (error) {
            await errorHandler(error as AxiosError, this);
            developmentLogs(error as AxiosError)
        }
    }

    async updateFarmName(editName: string){
        try{
            await 
                axios.put(
                    `${import.meta.env.VITE_BACKEND_URL}/users/farms/${this.farmUuid}`,
                    {
                        farmName: editName
                    },
                    {
                        headers:{
                            'Authorization': `Bearer ${await getValidToken()}`
                        }
                    })
            
        } catch (error) {
            await errorHandler(error as AxiosError, this);
            developmentLogs(error as AxiosError)
        }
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
    try{
        let response = await 
            axios.get(
                `${import.meta.env.VITE_BACKEND_URL}/users/farms`,
                {
                    headers:{
                        'Authorization': `Bearer ${await getValidToken()}`
                    }
                })
                
        return response.data.map((obj: any) => new FarmData(obj));
    } catch (error) {
        developmentLogs(error as AxiosError)
        return []
    }
}