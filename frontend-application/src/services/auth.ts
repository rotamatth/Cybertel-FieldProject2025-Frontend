import { GenericOAuth2 } from "@capacitor-community/generic-oauth2";
import { SecureStorage } from "@aparajita/capacitor-secure-storage";

const config = {
  authorizationBaseUrl: `${import.meta.env.VITE_KEYCLOAK_URL}/realms/${import.meta.env.VITE_KEYCLOAK_REALM}/protocol/openid-connect/auth`,
  accessTokenEndpoint: `${import.meta.env.VITE_KEYCLOAK_URL}/realms/${import.meta.env.VITE_KEYCLOAK_REALM}/protocol/openid-connect/token`,
  scope: "openid profile email offline_access",
  responseType: "code",
  appId: import.meta.env.VITE_CLIENT_ID,
  redirectUrl: "frontend-application://frontend-application.com/home",
  pkceEnabled: true
};


export async function login() {
  try {
    const result = await GenericOAuth2.authenticate(config);
    console.log("OAuth2 result", result);

    // result contains { access_token, refresh_token, id_token, ... }
    if (result?.access_token) {
      await SecureStorage.set("access_token", result.access_token);
    }
    if (result?.refresh_token) {
      await SecureStorage.set("refresh_token", result.refresh_token);
    }

    return result;
  } catch (err) {
    console.error("Login failed", err);
    throw err;
  }
}

export async function logout() {
  const idToken = await SecureStorage.get("id_token"); // optional but useful
  await GenericOAuth2.logout(config, idToken as string);

  await SecureStorage.clear();
}


export async function getValidToken() {
  const token = await SecureStorage.get("access_token");
  return token || null;
}

export async function refresh() {
  const refreshToken = await SecureStorage.get("refresh_token");
  if (!refreshToken) return null;

  try {
    const result = await GenericOAuth2.refreshToken({
      appId: import.meta.env.VITE_CLIENT_ID,
      accessTokenEndpoint: config.accessTokenEndpoint,
      refreshToken: refreshToken as string,
      scope: config.scope
    });

    if (result?.access_token) {
      await SecureStorage.set("access_token", result.access_token);
    }
    if (result?.refresh_token) {
      await SecureStorage.set("refresh_token", result.refresh_token);
    }

    return result.access_token;
  } catch (err) {
    console.error("Refresh failed", err);
    return null;
  }
}

