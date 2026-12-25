import "dotenv/config";

const required = ["DATABASE_URL", "JWT_SECRET"];
for (const key in required) {
  if (!process.env[key]) {
    throw new Error(`Missing required environmental variables: ${key}`);
  }
}

if (process.env.JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET length must be atleast 32 character long");
}
export const config = {
  port: process.env.PORT || 8000,
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpireIn: "3h",
};
