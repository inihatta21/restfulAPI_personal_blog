import Joi from "joi";

const loginValidation = Joi.object({
  username: Joi.string()
    .max(50)
    .pattern(/^[a-zA-Z0-9._-]+$/)
    .required(),
  password: Joi.string()
    .max(50)
    .required(),
});

const updateBiodataValidation = Joi.object({
  nama: Joi.string().max(50).required(),
  pendidikan: Joi.string().required(),
  image: Joi.string().required(),
  deskripsi: Joi.string().required()
})

const updateProjectValidation = Joi.object({
  nama: Joi.string().max(50).required(),
  link: Joi.string().required(),
  deskripsi: Joi.string().required()
})

const deleteProjectValidation = Joi.number().max(10).required();

const createProjectValidation = Joi.object({
  nama: Joi.string().max(50).required(),
  link: Joi.string().required(),
  deskripsi: Joi.string().required(),
  images: Joi.string().required()
})

const logoutValidation = Joi.object({
  id: Joi.number().required()
})

export { loginValidation, updateBiodataValidation, updateProjectValidation, deleteProjectValidation, createProjectValidation, logoutValidation };