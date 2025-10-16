export interface Entity {
    createEntity(): Promise<Entity>;
}