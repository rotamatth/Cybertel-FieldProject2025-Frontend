import axios from "axios";
import { getValidToken } from "./auth";

export type MeasureType = "Umidità" | "Temperatura" | "Azoto" | "Potassio" | "Fosforo" | "Salinità" | "Conducibilità" | "Ph"

interface MeasureDataParams {
    serialNumber?: string;
    measurementType?: MeasureType | '';
    value?: number;
    unit?: string;
    recordedAt?: Date;
}

export class MeasureData implements MeasureDataParams {
    serialNumber: string;
    measurementType: MeasureType | '';
    value: number;
    unit: string;
    recordedAt: Date;

    /**
     * Constructs a new MeasureData instance.
     * 
     * @param {MeasureDataParams} [obj] Optional parameters to initialize the measure data.
     */
    public constructor();
    public constructor(obj?: MeasureDataParams);
    public constructor(obj?: MeasureDataParams){
        this.serialNumber = obj?.serialNumber ?? '';
        this.measurementType = obj?.measurementType ?? '';
        this.unit = obj?.unit ?? '';
        this.value = obj?.value ?? 0;
        this.recordedAt = obj?.recordedAt ?? new Date();
    }
}

export async function getAllMeasuresPerSensor(serialNumber: string): Promise<Record<MeasureType, MeasureData[]>>{
    try{
        let response = await 
        axios.get(
            `${import.meta.env.VITE_BACKEND_URL}/measures/sensors/${serialNumber}/all_measurements`,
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
            "Conducibilità": [],
            "Ph": []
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
        "Conducibilità": [],
        "Ph": []
    };

    for (const measure of measures) {
        if (measure.measurementType && finalData[measure.measurementType]) {
            finalData[measure.measurementType].push(measure);
        }
    }

    console.log(measures);
    console.log(finalData);
    return finalData;
}
