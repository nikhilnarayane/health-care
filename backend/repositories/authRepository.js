
const User = require("../models/User");

const findByEmailOrUsername = async (loginId) => {
  return await User.findOne({
    $or: [
      { email: loginId },
      { username: loginId }
    ]
  }).select("+password");
};

const findByEmail = async (email) => {
  return await User.findOne({ email });
};

const findByUsername = async (username) => {
  return await User.findOne({ username });
};

const createUser = async (userData) => {
  return await User.create(userData);
};

const findUserById = async (id) => {
  return await User.findById(id).select(
    "name email mobile username role createdAt"
  );
};

module.exports = {
  findByEmailOrUsername,
  findByEmail,
  findByUsername,
  createUser,
  findUserById
};
