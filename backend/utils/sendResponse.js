const sendResponse = (res, statusCode, success, message, data = null, pagination = null) => {
  const payload = {
    success,
    message
  };

  if (data !== null && data !== undefined) {
    payload.data = data;
  }

  if (pagination) {
    payload.pagination = pagination;
  }

  return res.status(statusCode).json(payload);
};

module.exports = sendResponse;
