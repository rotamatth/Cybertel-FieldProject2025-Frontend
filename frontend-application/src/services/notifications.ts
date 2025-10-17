/**
 * Represents a notification message in the system.
 * 
 * This class is used to structure notifications related to sensors or other events,
 * including the severity, title, content, and associated sensor name.
 */
export class NotificationData {

    /** Severity of the notification: 'success', 'warning', or 'danger' */
    severity: string;

    /** Title of the notification */
    title: string;

    /** Detailed content or message of the notification */
    content: string;

    /** Name of the sensor related to the notification */
    sensorName: string;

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
    public constructor(severity: string, title: string, content: string, sensorName: string){
        if(!(severity === 'success' || severity === 'warning' || severity === 'danger')){
            throw new Error(`Severity: '${severity}' not admitted`)
        }
        this.severity = severity
        this.title = title;
        this.content = content;
        this.sensorName = sensorName;
    }
}