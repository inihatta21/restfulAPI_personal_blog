import supertest from "supertest";
import { web } from "../src/application/web";
import { prisma } from "../src/application/database.js";

async function createProject() {
  return prisma.project.create({
    data: {
      id: 1,
      nama: "test",
      link: "test link",
      deskripsi: "test deskripsi",
      images: "test image"
    },
  });
}


async function clearProject() {
  return prisma.project.deleteMany();
}

describe("GET /api/project/:id", () => {

  beforeEach(async () => {
    await createProject();
  });

  afterEach(async () => {
    await clearProject();
  });

  it("get project with id success", async () => {
    const resultData = await supertest(web).get("/api/project/1");

    expect(resultData.status).toBe(200);
    expect(resultData.body.data.nama).toBe("test")
    expect(resultData.body.data.link).toBe("test link")
    expect(resultData.body.data.deskripsi).toBe("test deskripsi")
    expect(resultData.body.data.images).toBe("test image")
  });
});
