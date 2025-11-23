import { Router } from "express";
const router = Router()
import {upload, uplaodFile } from "../controllers/uplaodController.js";

router.post('/uploadfile',upload.single("avatar"),uplaodFile)

export default router