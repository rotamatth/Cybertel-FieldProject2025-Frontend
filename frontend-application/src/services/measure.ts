import axios from "axios";
import { getValidToken } from "./auth";

export type MeasureType = "Umidità" | "Temperatura" | "Azoto" | "Potassio" | "Fosforo" | "Salinità" | "Conducibilità"

interface MeasureDataParams {
    serial_number?: string;
    measurement_type?: MeasureType | '';
    value?: number;
    unit?: string;
    local_date_time?: Date;
}

export class MeasureData implements MeasureDataParams {
    serial_number: string;
    measurement_type: MeasureType | '';
    value: number;
    unit: string;
    local_date_time: Date;

    /**
     * Constructs a new MeasureData instance.
     * 
     * @param {MeasureDataParams} [obj] Optional parameters to initialize the measure data.
     */
    public constructor();
    public constructor(obj?: MeasureDataParams);
    public constructor(obj?: MeasureDataParams){
        this.serial_number = obj?.serial_number ?? '';
        this.measurement_type = obj?.measurement_type ?? '';
        this.unit = obj?.unit ?? '';
        this.value = obj?.value ?? 0;
        this.local_date_time = obj?.local_date_time ?? new Date();
    }
}

export async function getAllMeasuresPerSensor(serial_number: string): Promise<Record<MeasureType, MeasureData[]>>{
    try{
        let response = await 
        axios.get(
            `${import.meta.env.VITE_BACKEND_URL}/measures/sensors/${serial_number}/all_measurements`,
            {
                headers:{
                    'Authorization': `Bearer ${await getValidToken()}`
                }
            })

        let measureData: Array<MeasureData> = response.data
        return orderMeasuresPerType(measureData)
    } catch {
        return {
            "Umidità": [],
            "Temperatura": [],
            "Azoto": [],
            "Potassio": [],
            "Fosforo": [],
            "Salinità": [],
            "Conducibilità": []
        };
    }
}

export function orderMeasuresPerType(measures: MeasureData[]): Record<MeasureType, MeasureData[]> {
    const finalData: Record<MeasureType, MeasureData[]> = {
        "Umidità": [],
        "Temperatura": [],
        "Azoto": [],
        "Potassio": [],
        "Fosforo": [],
        "Salinità": [],
        "Conducibilità": []
    };

    for (const measure of measures) {
        if (measure.measurement_type && finalData[measure.measurement_type]) {
            finalData[measure.measurement_type].push(measure);
        }
    }

    return finalData;
}
