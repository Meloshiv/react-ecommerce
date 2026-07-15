const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadDestination = path.join(__dirname, "../public");



if (!fs.existsSync(uploadDestination)) {
  fs.mkdir(uploadDirectory, { recursive: true });
}
const storage = multer.diskStorage({
  destination: function (rq, file, cd) {
    cd(null, uploadDestination);
  },
  filename: function (req, file, cd) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const mimetype = file.originalname.split(".")[1];

    cd(null, file.fieldname + "-" + uniqueSuffix + "." + mimetype);
  },
});
const upload = multer({ storage: storage });
module.exports = upload;
