// src/utils/response.js
exports.success = (res, data, message = 'Success', status = 200) => {
  return res.status(status).json({
    status: 'success',
    message,
    data,
  });
};

exports.error = (res, message = 'Something went wrong', status = 500, details = null) => {
  return res.status(status).json({
    status: 'error',
    message,
    details,
  });
};
