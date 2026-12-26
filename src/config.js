import "dotenv/config";

const required = ["DATABASE_URL", "JWT_SECRET"];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error("Missing required variables", key);
  }
}
if (process.env.JWT_SECRET < 32) {
  throw new Error("Secret must be atleast 32 character long ");
}

export const config = {
  jwtSecret: process.env.JWT_SECRET,
  port: process.env.PORT || 4000,
  dataBaseUrl: process.env.DATABASE_URL,
  jwtExpiresIn: "3h",
};
