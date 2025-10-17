import { Geolocation, Position, PermissionStatus } from '@capacitor/geolocation'
import { DataType, SecureStorage } from '@aparajita/capacitor-secure-storage';

const STORAGE_KEY: string = 'gps-permissions';

export class Coordinates {
    latitude: number;
    longitude: number;

    public constructor(position: Position){
        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;
    }
}

async function getCurrentPermissions(): Promise<boolean | null> {
    return await SecureStorage.get(STORAGE_KEY) as boolean | null;
}

async function permissionsGranted(): Promise<boolean> {
    let permissions: PermissionStatus = await Geolocation.checkPermissions();
    return permissions.location === 'granted' || permissions.coarseLocation === 'granted'
}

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

async function updateCurrentPermissions(currentPermissions: boolean): Promise<boolean> {
    let permissionsOnAndroid: boolean = await permissionsGranted();
    if(currentPermissions !== permissionsOnAndroid) {
        await SecureStorage.set(STORAGE_KEY, permissionsOnAndroid)
        return permissionsOnAndroid
    }
    return currentPermissions
}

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