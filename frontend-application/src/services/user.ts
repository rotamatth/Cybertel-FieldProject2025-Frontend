import axios from 'axios';
import { getValidToken } from './auth';


/**
 * Represents the details of a user.
 * 
 * Includes username, email, first name, and last name.
 */
export class UserInfo {

  /** The username of the user */
  username: string;

  /** The email of the user */
  email: string;

  /** The first name of the user */
  firstName: string;

  /** The last name of the user */
  lastName: string;

  /**
   * Constructs a new UserInfo object.
   * 
   * All fields are optional and default to empty strings if not provided.
   * 
   * @param {Partial<UserInfo>} [data] Optional partial data to initialize the user info.
   */
  constructor(data?: Partial<UserInfo>) {
    this.username = data?.username ?? ''
    this.email = data?.email ?? ''
    this.firstName = data?.firstName ?? ''
    this.lastName = data?.lastName ?? ''
  }
}

/**
 * Fetches the details of the currently authenticated user from the backend.
 * 
 * 1. Sends a GET request to the `/users/me/details` endpoint.
 * 2. Includes the Authorization header with a valid access token.
 * 3. Returns the user info as a `UserInfo` object.
 * 
 * @returns {Promise<UserInfo>} A promise resolving to the current user's details.
 * @throws {any} Throws if the request fails or the token is invalid.
 */
export async function getUserInfo(): Promise<UserInfo> {
    let response = await axios
        .get(
            `${import.meta.env.VITE_BACKEND_URL}/users/me/details`,
        {
            headers:{
                'Authorization': `Bearer ${await getValidToken()}`
            }

        })

    let userInfo: UserInfo = response.data
    return userInfo
}