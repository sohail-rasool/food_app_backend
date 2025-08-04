import jwt from "jsonwebtoken";
const generateToken = (user, res) => {
  const token = jwt.sign({ userId: user?._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
  res.cookie("jwt", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== "development",
    sameSite: "strict",
    maxAge: 86400000, // milli seconds
  });
};

export default generateToken;
