import { inProduction } from "../constants.js";

function getMaxAge(cookieName) {
   let data;

   if (cookieName === "accessToken") {
      data = process.env.ACCESS_TOKEN_EXPIRY;
   } else if (cookieName === "refreshToken") {
      data = process.env.REFRESH_TOKEN_EXPIRY;
   } else {
      throw new Error("Invalid cookie name");
   }

   const value = Number(data.slice(0, -1));
   const timeUnit = data.slice(-1);

   if (isNaN(value)) {
      throw new Error(`Invalid expiry format: ${data}`);
   }

   let multiplier;

   switch (timeUnit) {
      case "s":
         multiplier = 1000;
         break;
      case "m":
         multiplier = 1000 * 60;
         break;
      case "h":
         multiplier = 1000 * 60 * 60;
         break;
      case "d":
         multiplier = 1000 * 60 * 60 * 24;
         break;
      default:
         throw new Error(`Invalid time unit: ${timeUnit}`);
   }

   return value * multiplier;
}

function generateOptions(cookieName) {
   return {
      httpOnly: true,
      sameSite: "strict",
      maxAge: getMaxAge(cookieName),
      secure: inProduction,
      path: "/",
   };
}

export const assignCookie = (response, cookieName, cookie) => {
   response.cookie(cookieName, cookie, generateOptions(cookieName));
};

export const removeCookie = (response, cookieName) => {
   response.clearCookie(cookieName, generateOptions(cookieName));
};
