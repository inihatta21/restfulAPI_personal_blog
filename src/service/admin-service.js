import { prisma } from "../application/database.js";
import { ResponseError } from "../error/error.js";
import { validate } from "../validation/validation.js";
import bcrypt from "bcrypt";

import {
  loginValidation,
  updateBiodataValidation,
  updateProjectValidation,
  deleteProjectValidation,
  createProjectValidation,
  logoutValidation,
} from "../validation/admin-validation.js";
import { v4 as uuid } from "uuid";

const login = async (request) => {
  const data = validate(loginValidation, request);

  const checkData = await prisma.users.findFirst({
    where: {
      username: data.username,
    },
    select: {
      username: true,
      password: true,
    },
  });

  if (!checkData) {
    throw new ResponseError(400, "username or password wrong");
  }

  const validPassword = await bcrypt.compare(data.password, checkData.password);

  if (!validPassword) {
    throw new ResponseError(400, "username or password wrong");
  }

  const token = uuid().toString();

  return prisma.users.update({
    data: {
      token: token,
    },
    where: {
      id: 1,
    },
    select: {
      token: true,
    },
  });
};

const updateBiodata = async (request) => {
  const data = validate(updateBiodataValidation, request);

  return prisma.biodata.update({
    where: {
      id: 1,
    },
    data: {
      nama: data.nama,
      pendidikan: data.pendidikan,
      image: data.image,
      deskripsi: data.deskripsi,
    },
  });
};

const updateProject = async (params, request) => {
  const data = validate(updateProjectValidation, request);

  const paramsInt = parseInt(params);

  const checkData = await prisma.project.findUnique({
    where: {
      id: paramsInt,
    },
  });

  if (!checkData) {
    throw new ResponseError(404, "Project not found");
  }

  return prisma.project.update({
    where: {
      id: paramsInt,
    },
    data: {
      nama: data.nama,
      link: data.link,
      deskripsi: data.deskripsi,
    },
  });
};

const deleteProject = async (params) => {
  const data = validate(deleteProjectValidation, params);

  const checkData = await prisma.project.findUnique({
    where: {
      id: data,
    },
  });

  if (!checkData) {
    throw new ResponseError(404, "Project not found");
  }

  return prisma.project.delete({
    where: {
      id: data,
    },
  });
};

const createProject = async (request) => {
  const data = validate(createProjectValidation, request);

  const checkNameProject = await prisma.project.findFirst({
    where: {
      nama: data.nama,
    },
  });

  if (checkNameProject) {
    throw new ResponseError(400, "Project name already exists");
  }

  return prisma.project.create({
    data: {
      nama: data.nama,
      link: data.link,
      deskripsi: data.deskripsi,
      images: data.images
    },
    select: {
      nama: true,
      link: true,
      deskripsi: true,
      images: true
    },
  });
};

const logout = async (id) => {

  const data = validate(logoutValidation, id);

  const admin = await prisma.users.findUnique({
    where: {
      id: parseInt(data.id),
    },
  });

  if (!admin) {
    throw new ResponseError(404, "user is not found");
  }

  return prisma.users.update({
    where: {
      id: parseInt(data.id),
    },
    data: {
      token: null,
    },
    select: {
      username: true
    }
  });
};

export default {
  login,
  updateBiodata,
  updateProject,
  deleteProject,
  createProject,
  logout
};
