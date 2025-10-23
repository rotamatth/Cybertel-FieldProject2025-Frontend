/**
 * Represents a generic entity in the system.
 * 
 * This interface is implemented by all entities that can be created via the backend,
 * such as `SensorData` or `FarmData`. It allows uniform handling of different
 * entity types in the application, for example on the `NewEntity` page.
 */
export interface Entity {
    /**
     * Creates the entity in the backend.
     * 
     * This method must be implemented by all classes that implement `Entity`.
     * It is responsible for:
     *   1. Preparing the request payload.
     *   2. Sending the appropriate POST request to the backend.
     *   3. Returning the created entity.
     * 
     * @returns {Promise<Entity>} A promise that resolves with the created entity.
     * @throws {any} Throws if the backend request fails.
     */
    createEntity(): Promise<boolean>;
}
