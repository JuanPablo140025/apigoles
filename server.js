// server.js
const express = require("express");
const app = express();
const PORT = 3000;

// Middleware para que el servidor entienda datos en formato JSON
app.use(express.json());

// Ruta de bienvenida en la raíz
app.get("/", (req, res) => {
    res.send("¡Tu servidor de TarjetasAPI está funcionando correctamente!");
});

// Conectamos el router modular bajo el endpoint /tarjetas
const tarjetasRouter = require("./routes/tarjetas");
app.use("/tarjetas", tarjetasRouter);

// Ponemos a escuchar el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo con éxito en http://localhost:${PORT}`);
});