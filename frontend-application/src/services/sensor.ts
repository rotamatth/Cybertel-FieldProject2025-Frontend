import axios, { AxiosError } from "axios";
import { getValidToken } from '@/services/auth'
import { Entity } from "./entity_interface";
import { errorHandler, ErrorMessageHandler } from "./errors";
import { successToast } from "./toast";

/**
 * Optional parameters for constructing a SensorData object.
 * All fields are optional to allow flexible initialization.
 */
interface SensorDataParams {
    /** Unique identifier of the sensor */
    sensor_serial_number?: string;
    /** Unique identifier of the farm */
    farm_uuid?: string;
    /** Name of the sensor */
    name?: string;
    /** Last worrying severity */
    severity?: string;
}

/**
 * Represents a farm entity in the system.
 * 
 * @implements Entity interface, allowing creation via `createEntity()`.
 */
export class SensorData implements Entity, ErrorMessageHandler{
    sensor_serial_number: string;
    farm_uuid: string;
    name: string;
    severity?: string;

    /**
     * Constructs a new Sensor data instance.
     * 
     * @param {SensorDataParams} [obj] Optional parameters to initialize the sensor data.
     */
    public constructor();
    public constructor(obj?: SensorDataParams);
    public constructor(obj?: SensorDataParams){
        this.sensor_serial_number = obj?.sensor_serial_number ?? '';
        this.farm_uuid = obj?.farm_uuid ?? '';
        this.name = obj?.name ?? '';
        this.severity = obj?.severity;
    }

    /**
     * Prepares the body object for POST requests to the backend.
     * 
     * 
     * @returns {object} Object containing the name, latitude, and longitude.
     */
    bodyForPostRequest(): {} {
        if(
            this.name === null || 
            this.name === "" || 
            this.sensor_serial_number === null || 
            this.sensor_serial_number === ""
        ){
            throw new Error("Aggiungi un nome al sensore")
        }
        return {
                    "sensorName": this.name, 
                    "serialNumber": this.sensor_serial_number
                }
    }

    getErrorMessage(error: AxiosError): string {
        if (error.response?.status === 404) {
            return "Sensore non trovato.";
        } else if (error.response?.status === 400) {
            return "Richiesta non valida.";
        }   else if (error.response?.status === 409) {
            return "Questo sensore è già collegato ad un'altra fattoria.";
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
        try {
            await axios
                .post(
                    `${import.meta.env.VITE_BACKEND_URL}/farms/${this.farm_uuid}/sensors/pair_sensor`, 
                    this.bodyForPostRequest(),
                    {
                        headers: {
                            'Authorization': `Bearer ${await getValidToken()}`
                        },

                    }
                )
            await successToast('Sensore collegato correttamente!')
            return true
        } catch(error) {
            await errorHandler(error as AxiosError, this);
            return false
        }
    }
}

export async function getAllSensorsByFarmUuid(farm_uuid: String): Promise<SensorData[]>{
    try {
        let response = await
            axios.get(
                `${import.meta.env.VITE_BACKEND_URL}/${farm_uuid}`,
                {
                    headers:{
                        'Authorization': `Bearer ${await getValidToken()}`
                    }
                }
            )
        let sensorData: SensorData[] = response.data
        return sensorData
    } catch (error) {
        return []
    }
}
