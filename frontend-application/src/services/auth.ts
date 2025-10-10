import { GenericOAuth2 } from "@capacitor-community/generic-oauth2";
import { SecureStorage } from "@aparajita/capacitor-secure-storage";

export const config = {
  authorizationBaseUrl: `${import.meta.env.VITE_KEYCLOAK_URL}/realms/${import.meta.env.VITE_KEYCLOAK_REALM}/protocol/openid-connect/auth`,
  scope: "openid profile email offline_access",
  responseType: "code",
  appId: import.meta.env.VITE_CLIENT_ID,
  redirectUrl: "frontend-application://frontend-application.com",
  android: {
    redirectUrl: "frontend-application://frontend-application.com",
    handleResultOnNewIntent: true,
    handleResultOnActivityResult: true,
  },
  useCustomTabs: true,
  pkceEnabled: true,
  logsEnabled: true,
};

export async function login() {
  try {
    let result = await GenericOAuth2.authenticate(config);

    if (result.authorization_response) {
      const { code, request } = result.authorization_response;
      const codeVerifier = request.codeVerifier;

      const tokenUrl = `${import.meta.env.VITE_KEYCLOAK_URL}/realms/${import.meta.env.VITE_KEYCLOAK_REALM}/protocol/openid-connect/token`;

      const body = new URLSearchParams({
        grant_type: 'authorization_code',
        client_id: config.appId,
        code: code,
        redirect_uri: request.redirectUri,
        code_verifier: codeVerifier
      });

      const response = await fetch(tokenUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString()
      });

      const tokens = await response.json();

      // Store the access_token securely
      await SecureStorage.set("access_token", tokens.access_token);
      await SecureStorage.set("refresh_token", tokens.refresh_token);

      return true;
    } else {
      console.error('OAuth2 failed:', result);
      return false;
    }
  } catch (err) {
    console.error("Login failed", err);
    throw err;
  }
}

export async function logout() {
  const idToken = await SecureStorage.get("access_token"); // optional but useful
  await GenericOAuth2.logout(config, idToken as string);
  await SecureStorage.clear();
}

function jwtDecode(token: string | undefined) {
  if(token === undefined ){
    return false
  }
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        .split("")
        .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
        .join("")
    );

    const decoded = JSON.parse(jsonPayload);

    // Check if token has expired
    if (decoded.exp) {
      const currentTime = Math.floor(Date.now() / 1000);
      if (decoded.exp < currentTime) {
        console.warn("Token has expired!");
        return null;
      }
    }

    return true;
  } catch (error) {
    console.error("Invalid JWT token", error);
    return false;
  }
}

export async function getValidToken() {
  const token = await SecureStorage.get("access_token");
  return jwtDecode(token?.toString())? token: null;
}

export async function refresh() {
  const refreshToken = await SecureStorage.get("refresh_token");
  if (!refreshToken) return null;

  try {
    const result = await GenericOAuth2.refreshToken({
      appId: import.meta.env.VITE_CLIENT_ID,
      accessTokenEndpoint: `${import.meta.env.VITE_KEYCLOAK_URL}/realms/${import.meta.env.VITE_KEYCLOAK_REALM}/protocol/openid-connect/token`,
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
