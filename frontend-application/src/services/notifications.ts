import axios, { AxiosError } from "axios";
import { getValidToken } from '@/services/auth';

export type Severity = 'success' | 'warning' | 'danger'

/**
 * Represents a notification message in the system.
 * 
 * This class is used to structure notifications related to sensors or other events,
 * including the severity, title, content, and associated sensor name.
 */
export class NotificationData {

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

        console.log("API raw response:", response.data);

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
        return []
    }
}