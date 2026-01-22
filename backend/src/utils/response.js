export const sendSuccess = (res, data, status = 200, message = "Success") => {
  res.status(status).json({
    success: true,
    data,
    message,
  });
};

export const sendError = (res, status, message) => {
  res.status(status).json({
    success: false,
    error: message,
  });
};
