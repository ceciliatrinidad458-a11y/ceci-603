import express from "express";
import cors from "cors";
import morgan from "morgan";
import bodyParser from "body-parser";

import ProductoController from "./controllers/producto.controller.mjs";

const app = express();

app.use(morgan("dev"));
app.use(bodyParser.json());
app.use(cors());

app.use("/producto", ProductoController);

app.listen(9090, () => {
    console.log("Servidor corriendo en http://localhost:9090");
});