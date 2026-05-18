import { validate } from "../validation/validation.js";
import {
  getBiodataValidation,
  getProjectValidation,
} from "../validation/user-validation.js";

import { prisma } from "../application/database.js";
import { ResponseError } from "../error/error.js";

const getBiodata = async (request) => {
  const data = validate(getBiodataValidation, request);

  const dataToInt = parseInt(data.id);

  const resultData = await prisma.biodata.findUnique({
    where: {
      id: dataToInt,
    },
    select: {
      nama: true,
      pendidikan: true,
      image: true,
      deskripsi: true,
    },
  });

  if (!resultData) {
    throw new ResponseError(404, "data is not found");
  }

  return resultData;
};

const getAllProject = async () => {
  const data = await prisma.project.findMany();

  if (data === 0) {
    throw new ResponseError(404, "data is not found");
  }

  return data;
};

const getProject = async (request) => {
  const dataValidate = await validate(getProjectValidation, request);

  const data = await prisma.project.findUnique({
    where: {
      id: dataValidate.id,
    },
    select: {
      id: true,
      nama: true,
      link: true,
      deskripsi: true,
      images: true,
    },
  });

  if (!data) {
    throw new ResponseError(404, "project is not found");
  }

  return data;
};

export default {
  getBiodata,
  getAllProject,
  getProject,
};
