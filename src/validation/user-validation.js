import Joi from "joi";

const getBiodataValidation = Joi.object({
    id: Joi.string().max(5).required()
});

const getProjectValidation = Joi.object({
    id: Joi.number().max(11).required()
})

export {
    getBiodataValidation,
    getProjectValidation
}
