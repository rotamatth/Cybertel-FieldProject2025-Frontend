import axios, { AxiosError } from "axios";
import { getValidToken } from '@/services/auth';
import { successToast } from "./toast";
import { developmentLogs, errorHandler, ErrorMessageHandler } from "./errors";

export type Severity = 'success' | 'warning' | 'danger'

/**
 * Represents a notification message in the system.
 * 
 * This class is used to structure notifications related to sensors or other events,
 * including the severity, title, content, and associated sensor name.
 */
export class NotificationData implements ErrorMessageHandler{

    notificationDid: string;

    sensorSerial: string;

    sensorName: string;

    /** Severity of the notification: 'success', 'warning', or 'danger' */
    severity: Severity;

    /** Title of the notification */
    title: string;

    /** Detailed content or message of the notification */
    content: string;

    read: boolean;

    timestamp: Date;

    /**
     * Constructs a new NotificationData object.
     * 
     * Validates the severity value to ensure it is one of 'success', 'warning', or 'danger'.
     * 
     * @param {string} severity - Severity level of the notification.
     * @param {string} title - Title of the notification.
     * @param {string} content - Detailed content of the notification.
     * @param {string} sensorName - Name of the sensor associated with the notification.
     * @throws {Error} Throws an error if the severity is not one of the allowed values.
     */
    public constructor(
        severity: Severity, 
        title: string, 
        content: string, 
        sensorName: string,
        sensorSerial: string,
        notificationDid: string,
        read: boolean,
        timestamp: Date,
    ){
        this.severity = severity;
        this.title = title;
        this.content = content;
        this.sensorName = sensorName;
        this.sensorSerial = sensorSerial;
        this.notificationDid = notificationDid;
        this.read = read;
        this.timestamp = timestamp;
    }

    getErrorMessage(error: AxiosError): string {
        if (error.response?.status === 404) {
            return "Notifica non trovata.";
        } else if (error.response?.status === 400) {
            return "Richiesta non valida.";
        } else if (error.response?.status === 500) {
            return "Errore del server. Riprova più tardi.";
        } else if (error.message.includes("Network Error")) {
            return "Errore di rete. Controlla la connessione.";
        }
        return "Si è verificato un errore imprevisto.";
    }

    async markAsRead() {
        try {
            await 
                axios.patch(
                    `${import.meta.env.VITE_BACKEND_URL}/notifications/${this.notificationDid}/read`,
                    {},
                    {
                        headers: {
                            'Authorization': `Bearer ${await getValidToken()}`
                        }
                    }
                )
            await successToast('Notifica marcata come letta')
        } catch (error) {
            await errorHandler(error as AxiosError, this);
            developmentLogs(error as AxiosError)
        }
    }
}

export async function getAllNotifications(): Promise<NotificationData[]> {
    try{
        let response = await 
            axios.get(
                `${import.meta.env.VITE_BACKEND_URL}/notifications/me`,
                {
                    headers:{
                        'Authorization': `Bearer ${await getValidToken()}`
                    }
                })

        const notifications: NotificationData[] = response.data.map((n: any) => {
            return new NotificationData(
                n.severity.toLowerCase(),
                n.title,
                n.content,
                n.sensorName,
                n.sensorSerial,
                n.notificationDid,
                n.read,
                new Date(n.timestamp)
            );
        });

        return notifications
    } catch (error) {
        developmentLogs(error as AxiosError)
        return []
    }
}

export async function getAllNotificationsToBeRead(): Promise<NotificationData[]> {
    try{
        let response = await 
            axios.get(
                `${import.meta.env.VITE_BACKEND_URL}/notifications/me?unread=true`,
                {
                    headers:{
                        'Authorization': `Bearer ${await getValidToken()}`
                    }
                })

        const notifications: NotificationData[] = response.data.map((n: any) => {
            return new NotificationData(
                n.severity.toLowerCase(),
                n.title,
                n.content,
                n.sensorName,
                n.sensorSerial,
                n.notificationDid,
                n.read,
                new Date(n.timestamp)
            );
        });

        return notifications
    } catch (error) {
        developmentLogs(error as AxiosError)
        return []
    }
}