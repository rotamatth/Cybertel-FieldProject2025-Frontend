import { GenericOAuth2 } from "@capacitor-community/generic-oauth2";
import { SecureStorage } from "@aparajita/capacitor-secure-storage";

/**
 * OAuth2 configuration for Keycloak authentication.
 * 
 * Uses the GenericOAuth2 Capacitor plugin to handle authentication
 * with the Authorization Code flow with PKCE.
 */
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


/**
 * Performs OAuth2 login using Keycloak.
 * 
 * 1. Opens the OAuth2 authorization screen.
 * 2. Exchanges the authorization code for access and refresh tokens.
 * 3. Stores tokens securely using SecureStorage.
 * 
 * @returns {Promise<boolean>} True if login succeeded, false otherwise.
 * @throws {any} Rethrows any errors from the OAuth2 flow.
 */
export async function login(): Promise<boolean> {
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

/**
 * Logs out the current user.
 * 
 * 1. Optionally retrieves the access token.
 * 2. Calls the GenericOAuth2 logout endpoint.
 * 3. Clears all stored tokens from SecureStorage.
 */
export async function logout() {
  const idToken = await SecureStorage.get("access_token"); // optional but useful
  await GenericOAuth2.logout(config, idToken as string);
  await SecureStorage.clear();
}

/**
 * Decodes a JWT token and checks its expiration.
 * 
 * @param {string | undefined} token JWT token to decode
 * @returns {boolean | null} True if token is valid, null if expired, false if invalid
 */
function jwtDecode(token: string | undefined): boolean | null {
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

/**
 * Retrieves a valid access token if it exists and is not expired.
 * 
 * @returns {Promise<string | null>} Access token or null if invalid/expired
 */
export async function getValidToken(): Promise<string | null> {
  const token = await SecureStorage.get("access_token");
  return jwtDecode(token?.toString())? token as string | null: null;
}

/**
 * Refreshes the access token using the stored refresh token.
 * 
 * 1. Retrieves refresh token from SecureStorage.
 * 2. Calls GenericOAuth2 refreshToken endpoint.
 * 3. Updates stored access and refresh tokens.
 * 
 * @returns {Promise<string | null>} The new access token or null if refresh failed
 */
export async function refresh(): Promise<string | null> {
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
