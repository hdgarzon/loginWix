// Librarys
import { WIX_SITE_URL } from "data/envs";
import wixClient, { saveTokens } from "data/wix-client";

// Utils
import createValidObject from "utils/createValidObject";

/**
 * Callback for login Wix member
 * @param {object} params Params
 */
export default async function login(params) {
  try {
    const { email, password } = createValidObject(params);

    // Login wix member
    const wixAuthResponse = await wixClient.auth.login({ email, password });

    // Validate success state
    if (wixAuthResponse.loginState !== "SUCCESS") {
      throw "Unknown error to login";
    }

    // Get tokens generated in login and apply it to user session
    const tokens = await wixClient.auth.getMemberTokensForDirectLogin(
      wixAuthResponse.data.sessionToken
    );

    // Save tokens in wix client
    saveTokens(tokens);

    // Get wix member
    const wixMember = await wixClient.members.getCurrentMember({
      fieldsets: ["FULL"],
    });

    // Get fields
    const member = wixMember.member;
    const sessionToken = wixAuthResponse.data.sessionToken;

    // Create short member structure
    const shortMemberStructure = {
      _id: member?._id,
      loginEmail: member?.loginEmail,
      subscriptions: member?.subscriptions,
      contactDetails: member?.contactDetails,
    };

    // Define payload
    const payload = {
      sessionToken: sessionToken,
      member: shortMemberStructure,
    };

    // Create session token with http functions
    const apiResponse = await fetch(
      `${WIX_SITE_URL}/_functions/createSessionToken`,
      {
        method: "POST",
        body: JSON.stringify(payload),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    // Get api response from wix function
    const data = await apiResponse.json();

    return {
      member: member,
      token: data.token,
      sessionToken: sessionToken,
    };
  } catch (error) {
    console.error("Error to login wix member", { error });
    throw error;
  }
}
