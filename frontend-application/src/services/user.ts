import axios from 'axios';
import { getValidToken } from './auth';

export class UserInfo {
  username: string
  email: string
  firstName: string
  lastName: string

  constructor(data?: Partial<UserInfo>) {
    this.username = data?.username ?? ''
    this.email = data?.email ?? ''
    this.firstName = data?.firstName ?? ''
    this.lastName = data?.lastName ?? ''
  }
}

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