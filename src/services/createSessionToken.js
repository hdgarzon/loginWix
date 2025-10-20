// Librarys
import jsonwebtoken from "jsonwebtoken";

// Constants
import { PRIVATE_KEY } from "data/envs";

/**
 * Callback for create session token
 * @param {object} member Member
 */
export default async function createSessionToken(member) {
  // Validate 'member' param
  if (!member) return "";

  // Create session token
  return jsonwebtoken.sign(
    {
      memberId: member._id,
      origen: "wix-pro-pinch",
      loginEmail: member.loginEmail,
      lastName: member.contactDetails?.lastName ?? "",
      firstName: member.contactDetails?.firstName ?? "",
      suscriptions: member.suscriptions ? member.suscriptions : [],
    },
    PRIVATE_KEY,
    { algorithm: "RS256", expiresIn: "2d" }
  );
}
