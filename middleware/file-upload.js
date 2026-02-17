const multer = require("multer");

const crypto = require("crypto");

const randomString = (length) => {
    return crypto.randomBytes(length).toString('hex');
};

const fileFilter = (req, file, cb) => {
    if (
        file.mimetype === "image/png" ||
        file.mimetype === "image/jpg" ||
        file.mimetype === "image/jpeg"
    ) {
        cb(null, true);
    } else {
        cb(null, false);
    }
};

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
        cb(null, randomString(10) + "-" + file.originalname);
    },
});

module.exports = multer({ storage: storage, fileFilter: fileFilter });
