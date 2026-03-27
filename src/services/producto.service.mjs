import connect from "../middlewares/db.mjs";

async function obtenerRegistros() {
    const db = await connect();
    const [rows] = await db.execute("SELECT * FROM productos");
    return rows;
}

async function crearRegistro(nombre) {
    const db = await connect();
    await db.execute("INSERT INTO productos (nombre) VALUES (?)", [nombre]);
}

async function editarRegistro(id, nombre) {
    const db = await connect();
    await db.execute("UPDATE productos SET nombre = ? WHERE id = ?", [nombre, id]);
}

async function eliminarRegistro(id) {
    const db = await connect();
    await db.execute("DELETE FROM productos WHERE id = ?", [id]);
}

export default {
    obtenerRegistros,
    crearRegistro,
    editarRegistro,
    eliminarRegistro
};