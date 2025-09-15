import express from "express";
import { getAllCarros, getCarrosById, createCarro, deleteCarro, updateCarros } from "../controllers/carrosController.js";

const router = express.Router();

router.get("/", getAllCarros)
router.get("/:id",getCarrosById)
router.post("/", createCarro)
router.delete("/:id", deleteCarro)
router.put("/:id", updateCarros)

export default router;