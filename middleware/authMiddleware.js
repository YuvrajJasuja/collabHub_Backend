export const authMiddleware = (req, res, next) => {
  // Pretend user is logged in with this ID:
  req.userId = "672fa123abc4567890def123"; // dummy userId
  next();
};
