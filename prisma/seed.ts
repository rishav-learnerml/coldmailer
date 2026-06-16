import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { email: "demo@coldmailer.local" },
    update: {},
    create: { email: "demo@coldmailer.local" },
  });

  await prisma.job.createMany({
    data: [
      {
        title: "Frontend Engineer",
        company: "Acme Corp",
        location: "Remote",
        remote: true,
        description: "Build React apps",
        source: "example",
        sourceUrl: "https://example.com/jobs/1",
      },
    ],
  });

  console.log("Seeded demo user", user.email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
