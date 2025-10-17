import { Geolocation, Position, PermissionStatus } from '@capacitor/geolocation'
import { DataType, SecureStorage } from '@aparajita/capacitor-secure-storage';

const STORAGE_KEY: string = 'gps-permissions';

/**
 * Represents geographic coordinates (latitude and longitude).
 */
export class Coordinates {
    latitude: number;
    longitude: number;

    /**
     * Constructs a Coordinates object from a Capacitor Position object.
     * @param position - The Position object obtained from Geolocation.
     */
    public constructor(position: Position){
        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;
    }
}

/**
 * Retrieves the current GPS permission status stored in SecureStorage.
 * 
 * @returns {Promise<boolean | null>} Returns `true` if permission is granted,
 * `false` if denied, or `null` if no permission information is stored yet.
 */
async function getCurrentPermissions(): Promise<boolean | null> {
    return await SecureStorage.get(STORAGE_KEY) as boolean | null;
}

/**
 * Checks the current GPS permission status directly from the device.
 * 
 * Works for both fine (`location`) and coarse (`coarseLocation`) location permissions.
 * 
 * @returns {Promise<boolean>} True if at least one permission is granted.
 */
async function permissionsGranted(): Promise<boolean> {
    let permissions: PermissionStatus = await Geolocation.checkPermissions();
    return permissions.location === 'granted' || permissions.coarseLocation === 'granted'
}

/**
 * Requests GPS permissions from the user if not already granted.
 * 
 * 1. Checks if permissions are stored in SecureStorage.
 * 2. If not stored, checks the device permissions.
 * 3. If device permissions are not granted, requests permissions from the user.
 * 4. Stores the result in SecureStorage for future reference.
 * 
 * @returns {Promise<boolean>} True if permissions are granted, false otherwise.
 */
async function requestPermissions(): Promise<boolean> {
    let currentPermissions = await getCurrentPermissions();
    if(currentPermissions !== null) return await updateCurrentPermissions(currentPermissions);
    let permissions: boolean = await permissionsGranted();
    if(!permissions){
        let newPermissions: PermissionStatus = await Geolocation.requestPermissions()
        let permissionsGranted: boolean = newPermissions.location === 'granted' || newPermissions.coarseLocation === 'granted'
        await SecureStorage.set(STORAGE_KEY, permissionsGranted)
        return permissionsGranted
    }
    return permissions
}

/**
 * Updates the stored permission status if it differs from the current device permission status.
 * 
 * This ensures the SecureStorage entry remains synchronized with the actual device permissions.
 * 
 * @param {boolean} currentPermissions - The permission value currently stored in SecureStorage.
 * @returns {Promise<boolean>} The updated or current permission value.
 */
async function updateCurrentPermissions(currentPermissions: boolean): Promise<boolean> {
    let permissionsOnAndroid: boolean = await permissionsGranted();
    if(currentPermissions !== permissionsOnAndroid) {
        await SecureStorage.set(STORAGE_KEY, permissionsOnAndroid)
        return permissionsOnAndroid
    }
    return currentPermissions
}

/**
 * Retrieves the current geographic coordinates of the device.
 * 
 * If GPS permissions are not granted or an error occurs, returns default coordinates for Rome.
 * 
 * @returns {Promise<Coordinates>} The current coordinates if available, otherwise fallback coordinates.
 */
export async function getCoordinates(): Promise<Coordinates> {
    // Rome coordinates
    let basicCoords = {
        latitude: 41.9028, 
        longitude: 12.4964
    } as Coordinates

    try{
        let permissionsGranted: boolean = await requestPermissions()
        return permissionsGranted? new Coordinates(await Geolocation.getCurrentPosition()): basicCoords;
    } catch {
        return basicCoords
    }
}