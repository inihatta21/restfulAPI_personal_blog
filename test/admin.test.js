import supertest from "supertest";

import { web } from "../src/application/web.js";
import { prisma } from "../src/application/database.js";

async function createBiodata() {
  return prisma.biodata.create({
    data: {
      id: 1,
      nama: "Andi",
      pendidikan: "S1 Test",
      image: "foto test",
      deskripsi: "deskripsi andi",
    },
  });
}

async function createProject() {
  return prisma.project.create({
    data: {
      id: 1,
      nama: "Project A",
      link: "http://project-a.com",
      deskripsi: "Deskripsi Project A",
      images: "test images"
    },
  });
}

async function clearBiodata() {
  return prisma.biodata.deleteMany();
}

async function clearProject() {
  return prisma.project.deleteMany();
}

describe("SUCCESS /api/admin/", () => {
  beforeEach(async () => {
    await createBiodata();
    await createProject();
  });

  afterEach(async () => {
    await clearBiodata();
    await clearProject();
  });

  it("PATCH /update/biodata", async () => {
    const resultData = await supertest(web)
      .patch("/api/admin/update/biodata")
      .set(
        "Authorization",
        "test" /* ini adalah token dari users setelah login*/
      )
      .send({
        nama: "Joko",
        pendidikan: "S1 Kedokteran",
        image: "foto Joko",
        deskripsi: "Ini Orang Pinter",
      });

    expect(resultData.status).toBe(200);
    /* ini harus sesuai dengan yang dikirim ke dalam controllernya
        jika controller :
         const result = await adminService.updateBiodata(req.body);
            res.status(200).json({
              data: result,
            });

            maka gunakan body.data.properties
            
            jika controller:
             const result = await adminService.updateBiodata(req.body);
                res.status(200).json({
                  result,
                });

                maka gunakan body.result.properties
      */
    expect(resultData.body.data.nama).toBe("Joko");
    expect(resultData.body.data.pendidikan).toBe("S1 Kedokteran");
    expect(resultData.body.data.image).toBeDefined();
    expect(resultData.body.data.deskripsi).toBeDefined();
  });

  it("PATCH /update/project", async () => {
    const resultData = await supertest(web)
      .patch("/api/admin/update/project/1")
      .set(
        "Authorization",
        "test" /* ini adalah token dari users setelah login*/
      )
      .send({
        nama: "Project B",
        link: "http://project-a.com",
        deskripsi: "Deskripsi Project B",
      });

    expect(resultData.status).toBe(200);
    expect(resultData.body.data.nama).toBe("Project B");
    expect(resultData.body.data.link).toBe("http://project-a.com");
    expect(resultData.body.data.deskripsi).toBe("Deskripsi Project B");
  });

  it("DELETE /delete/project", async () => {
    const resultData = await supertest(web)
      .delete("/api/admin/delete/project/1")
      .set("Authorization", "test");

    console.log(resultData.body);

    expect(resultData.status).toBe(200);
    expect(resultData.body.message).toBe("Project berhasil dihapus");
  });

  it("POST /create/project", async () => {
    const resultData = await supertest(web)
      .post("/api/admin/create/project")
      .set("Authorization", "test")
      .send({
        nama: "Project C",
        link: "http://project-c.com",
        deskripsi: "Deskripsi Project C",
      });

    expect(resultData.status).toBe(200);
    expect(resultData.body.data.nama).toBe("Project C");
    expect(resultData.body.data.link).toBe("http://project-c.com");
    expect(resultData.body.data.deskripsi).toBe("Deskripsi Project C");
  });
});

describe("ERROR /api/admin/", () => {

  beforeEach(async () => {
    await createProject();
  })

  afterEach(async () => {
    await clearProject();
  })

  it("PATCH /updata/biodata (401 error)", async () => {
    const resultData = await supertest(web)
      .patch("/api/admin/update/biodata")
      .send({
        nama: "Joko",
        pendidikan: "S1 Kedokteran",
        image: "foto Joko",
        deskripsi: "Ini Orang Pinter",
      });

    expect(resultData.status).toBe(401);
  });

  it("PATCH /update/project (401 error)", async () => {
    const resultData = await supertest(web)
      .patch("/api/admin/update/project/1")
      .send({
        nama: "Project B",
        link: "http://project-a.com",
        deskripsi: "Deskripsi Project A",
      });

    expect(resultData.status).toBe(401);
  });

  it("PATCH /update/project (404 error)", async () => {
    const resultData = await supertest(web)
      .patch("/api/admin/update/project/3")
      .set("Authorization", "test")
      .send({
        nama: "Project B",
        link: "http://project-a.com",
        deskripsi: "Deskripsi Project A",
      });

    expect(resultData.status).toBe(404);
    expect(resultData.body.errors).toBe("Project not found");
  });

  it("DELETE /delete/project (401 error)", async () => {
    const resultData = await supertest(web).delete(
      "/api/admin/delete/project/1"
    );

    expect(resultData.status).toBe(401);
    expect(resultData.body.errors).toBe("Unautorization");
  });

  it("DELETE /delete/project (404 error)", async () => {
    const resultData = await supertest(web)
      .delete("/api/admin/delete/project/3")
      .set("Authorization", "test");

    expect(resultData.status).toBe(404);
    expect(resultData.body.errors).toBe("Project not found");
  });

  it("POST /create/project (401 error)", async () => {
    const resultData = await supertest(web).post(
      "/api/admin/create/project"
    ).send({
      nama: "Project C",
      link: "http://project-c.com",
      deskripsi: "Deskripsi Project C",
    });

    expect(resultData.status).toBe(401);
    expect(resultData.body.errors).toBe("Unautorization");
  });

  it("POST /create/project (400 error)", async () => {

    const resultData = await supertest(web)
      .post("/api/admin/create/project")
      .set("Authorization", "test")
      .send({
        nama: "Project A",
        link: "http://project-a.com",
        deskripsi: "Deskripsi Project A",
      });

    expect(resultData.status).toBe(400);
    expect(resultData.body.errors).toBe("Project name already exists");

  });
});