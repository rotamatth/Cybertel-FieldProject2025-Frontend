export class NotificationData {
    severity: string;
    title: string;
    content: string;
    sensorName: string;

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