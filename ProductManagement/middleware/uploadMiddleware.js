
import multer from "multer";

const storage = multer.memoryStorage();

const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp"
];

const upload = multer({
    storage,

    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1
    },

    fileFilter: (req, file, cb) => {
        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(
                new Error(
                    "Invalid file type. Only JPEG, PNG, GIF and WEBP are allowed."
                )
            );
        }
    }
});

export const uploadSingleFile = (req, res, next) => {

    upload.single("file")(req, res, (err) => {

        if (err instanceof multer.MulterError) {

            return res.status(400).json({
                message:
                    err.code === "LIMIT_FILE_SIZE"
                        ? "Image size exceeds the 5MB limit."
                        : err.message
            });

        }

        if (err) {

            return res.status(400).json({
                message: err.message
            });

        }

        next();

    });

};
