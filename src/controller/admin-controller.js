import adminService from "../service/admin-service.js";

const login = async (req, res, next) => {
  try {
    const result = await adminService.login(req.body);
    const { token } = result;

    res.cookie("token", token, { path: "/", signed: true, httpOnly: true });

    res.status(200).json({
      data: result,
    });
  } catch (e) {
    next(e);
  }
};

const updateBiodata = async (req, res, next) => {
  try {
    const result = await adminService.updateBiodata(req.body);
    res.status(200).json({
      data: result,
    });
  } catch (e) {
    next(e);
  }
};

const updateProject = async (req, res, next) => {
  try {
    const result = await adminService.updateProject(req.params.id, req.body);
    res.status(200).json({
      data: result,
    });
  } catch (e) {
    next(e);
  }
};

const deleteProject = async (req, res, next) => {
  try {
    await adminService.deleteProject(req.params.id);
    res.status(200).json({
      message: "Project berhasil dihapus",
    });
  } catch (e) {
    next(e);
  }
};

const createProject = async (req, res, next) => {
  try {
    const result = await adminService.createProject(req.body);
    res.status(200).json({
      data: result,
    });
  } catch (e) {
    next(e);
  }
};

const logout = async (req, res, next) => {
  try {
    const result = await adminService.logout(req.body)
    res.clearCookie("token")
    res.status(200).json({
      message: `${result.username} logout success`
    })
  } catch (e) {
    next(e)
  }
}

export default {
  login,
  updateBiodata,
  updateProject,
  deleteProject,
  createProject,
  logout
};
