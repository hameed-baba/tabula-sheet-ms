import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
  log:
    process.env.NODE_ENV === "development"
      ? ["query", "error", "warn"]
      : ["error"],
});

const connectDB = async () => {
  try {
    await prisma.$connect();

    console.log(`|DATABASE| Status : Connected\t\t |`);
    console.log("+--------+-------------------------------+");
  } catch (error) {
    console.error(`Database connection error: ${error.message}`);
    process.exit(1);
  }
};
const disConnectDB = async () => {
  await prisma.$disconnect();
};

export { prisma, connectDB, disConnectDB };
