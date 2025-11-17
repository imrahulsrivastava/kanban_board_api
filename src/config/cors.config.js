import { ALLOWED_CORS_ORIGINS } from "../constants.js";

function handleOrigin(origin, callback) {
   if (!origin || ALLOWED_CORS_ORIGINS.indexOf(origin) !== 1) {
      return callback(null, true);
   }

   return callback(new Error(`CORS Error: ${origin} origin not allowed`));
}

const corsConfig = {
   origin: handleOrigin,
   methods: ["GET", "POST", "PUT", "DELETE"],
   allowedHeaders: ["Content-Type"],
   credentials: true,
};

export default corsConfig;
