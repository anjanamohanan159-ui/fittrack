import axiosService from "../api/axiosService";

// Get all registered users
export const users = async () => {
  return await axiosService("GET", "/users", {});
};

// Register a new user
export const addUser = async (data) => {
  return await axiosService("POST", "/users", data);
};

// Find a user using their email address
export const getUserByEmail = async (email) => {
  return await axiosService("GET", `/users?email=${encodeURIComponent(email)}`, {});
};
