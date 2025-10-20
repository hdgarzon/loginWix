// Librarys
import { members } from "@wix/members";
import { createClient, OAuthStrategy } from "@wix/sdk";

// Constants
import { WIX_CLIENT_ID } from "data/envs";

const wixClient = createClient({
  modules: { members },
  auth: OAuthStrategy({ clientId: WIX_CLIENT_ID }),
});

/**
 * Callback for save tokens
 * @param {object} tokens Tokens
 */
export function saveTokens(tokens) {
  wixClient.auth.setTokens(tokens);
}

export default wixClient;
