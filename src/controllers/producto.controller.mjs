import express from "express";
import ProductoService from "../services/producto.service.mjs";

const router = express.Router();

router.get("/", async (req, res) => {
    const data = await ProductoService.obtenerRegistros();
    res.json(data);
});

router.post("/", async (req, res) => {
    const { nombre } = req.body;
    await ProductoService.crearRegistro(nombre);
    res.json({ mensaje: "Producto creado" });
});

router.put("/", async (req, res) => {
    const { id, nombre } = req.body;
    await ProductoService.editarRegistro(id, nombre);
    res.json({ mensaje: "Producto actualizado" });
});

router.delete("/:id", async (req, res) => {
    const { id } = req.params;
    await ProductoService.eliminarRegistro(id);
    res.json({ mensaje: "Producto eliminado" });
});

export default router;