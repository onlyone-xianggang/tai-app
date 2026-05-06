"use strict";
const public_utils = require("../public/utils.js");
const headers = () => {
  return {
    "Accept": "application/json",
    "Authorization": public_utils.UTILS.userToken() == null ? "" : public_utils.UTILS.userToken().accessToken
  };
};
exports.headers = headers;
