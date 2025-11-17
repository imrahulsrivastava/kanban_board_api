export const inProduction = process.env.NODE_ENV === "production";

export const DB_NAME = "userManagementApi";

export const ALLOWED_CORS_ORIGINS = [
   "http://localhost:3000",
   "http://localhost:3001",
   "http://localhost:5173",
   "http://localhost:5174",
];
