// Is either a SensorData or a FarmData
// It is used to have a clean dispatch on the NewEntity page
export interface Entity {
    createEntity(): Promise<Entity>;
}