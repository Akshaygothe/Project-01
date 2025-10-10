/** @format */

const fs = require("fs");

function logReqRes(fileNmae) {
  return (req, res, next) => {
    fs.appendFile(
      fileNmae,
      `${Date.now()} : ${req.ip}: ${req.method} : ${req.path}\n`,
      (err, data) => {
        next();
      },
    );
  };
}

module.exports = {
  logReqRes,
};
