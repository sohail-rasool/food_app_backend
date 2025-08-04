import bcrypt from "bcryptjs";

const users = [
  {
    name: "Sohail",
    email: "sohail@admin.com",
    isAdmin: true,
    password: bcrypt.hashSync("123456", 10),
  },
  {
    name: "john",
    email: "john@user.com",
    isAdmin: false,
    password: bcrypt.hashSync("123456", 10),
  },
];

export default users
