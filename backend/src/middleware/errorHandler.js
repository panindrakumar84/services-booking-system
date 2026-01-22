import { sendError } from "../utils/response.js";

export const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode || 500;

  console.log("Error handler: ", err.message);

  return sendError(res, statusCode, err.message || "Something went wrong!");
};
