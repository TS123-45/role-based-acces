function adminOnly(req, res, next) {
  const role = req.headers.role;

  if (role !== "admin") {
    return res.status(403).json({
      message: "Only admin allowed",
    });
  }

  next();// this is the imporatant line,without this a req will stuck forever. it allows to execute route handler.
}

module.exports = adminOnly;
