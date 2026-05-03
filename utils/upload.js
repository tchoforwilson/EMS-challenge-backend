import multer from "multer";
import sharp from "sharp";
import fs from "fs";
import path from "path";
import AppError from "./appError.js";
import catchAsync from "./catchAsync.js";

/**
 * @brief Multer memory storage
 */
const multerStorage = multer.memoryStorage();

/**
 * @brief Method to check uploaded files
 */
const multerFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) {
    cb(null, true);
  } else {
    cb(new AppError("Not an image! Please upload only images.", 400), false);
  }
};

/**
 * Maximum upload size 1MB
 */
const maxFileSize = 1 * 1000 * 1000;

/**
 * @brief Multer upload utility
 */
const upload = multer({
  storage: multerStorage,
  limits: { fileSize: maxFileSize },
  fileFilter: multerFilter,
});

/**
 * Upload multiple files
 */
export const uploadEmployeeFiles = upload.fields([
  { name: "photo", maxCount: 1 },
  { name: "document", maxCount: 1 },
]);

/**
 * @brief Resize photo and save document
 */
export const processEmployeeFiles = (dir) =>
  catchAsync(async (req, res, next) => {
    if (!req.files) return next();

    /**
     * Base URL
     */
    const baseUrl = `${req.protocol}://${req.get("host")}`;

    // employee name
    const employeeName = req.body.name || "employee";

    // clean employee name
    const cleanName = employeeName.trim().toLowerCase().replace(/\s+/g, "-");

    // unique id
    const uniqueId = Date.now();

    /**
     * PROCESS PHOTO
     */
    if (req.files.photo && req.files.photo.length > 0) {
      const photo = req.files.photo[0];

      // filename
      const photoFilename = `${cleanName}-${uniqueId}.jpeg`;

      /**
       * Absolute path
       */
      const photoPath = path.join("public", "images", dir, photoFilename);

      req.body.photo = `${baseUrl}/images/${dir}/${photoFilename}`;

      // resize and save
      await sharp(photo.buffer)
        .resize(500, 500)
        .toFormat("jpeg")
        .jpeg({ quality: 90 })
        .toFile(photoPath);
    }

    /**
     * PROCESS DOCUMENT
     */
    if (req.files.document && req.files.document.length > 0) {
      const document = req.files.document[0];

      // filename
      const documentFilename = `${cleanName}-${uniqueId}.jpeg`;

      /**
       * Absolute path
       */
      const documentPath = path.join(
        "public",
        "images",
        "documents",
        dir,
        documentFilename,
      );

      req.body.documentUrl = `${baseUrl}/documents/${dir}/${documentFilename}`;

      await sharp(document.buffer)
        .resize(500, 500)
        .toFormat("jpeg")
        .jpeg({ quality: 90 })
        .toFile(documentPath);
    }

    console.log(req.body);
    next();
  });
