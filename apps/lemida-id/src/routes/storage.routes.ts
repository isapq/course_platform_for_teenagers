
import { Router } from "express";
import { StorageController } from "../controllers/storage.controller.js";
import { upload } from "../middlewares/upload.js";

const storageRoutes = Router();

const storageController = new StorageController();

storageRoutes.get(
    "/test-connection",
    storageController.testStorageConnection.bind(storageController)
);

storageRoutes.post(
    "/upload-file",
    upload.single("file"),
    storageController.uploadFile.bind(storageController)
);

storageRoutes.get(
    "/list-files",
    storageController.listFiles.bind(storageController)
);

storageRoutes.post(
    "/generate-signed-url",
    storageController.createSignedUrl.bind(storageController)
);

storageRoutes.delete(
    "/delete-file",
    storageController.deleteFile.bind(storageController)
);

export default storageRoutes;
