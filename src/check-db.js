import "./config";
import { prisma } from "./db";

const count = await prisma.user.count();
console.log("Connected User in database : ", count);
await prisma.$disconnect();
