import userService from "../service/user-service.js";

const biodata = async (req, res, next) => {
  try {
    const result = await userService.getBiodata({ id: req.params.id });
    res.status(200).json({
      data: result,
    });
  } catch (e) {
    next(e);
  }
};

const allProject = async (req, res, next) => {
  try {
    const result = await userService.getAllProject();
    res.status(200).json({
      data: result,
    });
  } catch (e) {
    next(e);
  }
};

const project = async (req, res, next) => {
  try {
    const result = await userService.getProject(req.params)
    res.status(200).json({
      data: result,
    });
  } catch (e) {
    next(e);
  }
};

export default {
  biodata,
  allProject,
  project,
};
