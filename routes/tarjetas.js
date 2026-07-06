const express = require("express");
const router = express.Router();

// Importamos los datos iniciales de las tarjetas
const tarjetas = require("../data/tarjetasData");

// 1. POST /tarjetas — Registrar una nueva
router.post("/", (req, res) => {
    let nuevaTarjeta = { 
        id: tarjetas.length + 1, 
        ...req.body 
    };
    tarjetas.push(nuevaTarjeta);
    res.status(201).json({ 
        mensaje: "Tarjeta registrada con éxito", 
        tarjeta: nuevaTarjeta 
    });
});

// 2. GET /tarjetas — Obtener todas
router.get("/", (req, res) => {
    res.json(tarjetas);
});

// 3. GET /tarjetas/:id — Obtener una específica
router.get("/:id", (req, res) => {
    let id = parseInt(req.params.id);
    let tarjeta = tarjetas.find(t => t.id === id);

    if (!tarjeta) {
        return res.status(404).json({ error: "Tarjeta no encontrada" });
    }
    res.json(tarjeta);
});

// 4. PUT /tarjetas/:id — Actualizar una tarjeta
router.put("/:id", (req, res) => {
    let id = parseInt(req.params.id);
    let indice = tarjetas.findIndex(t => t.id === id);

    if (indice === -1) {
        return res.status(404).json({ error: "Tarjeta no encontrada" });
    }

    tarjetas[indice] = { id: id, ...req.body };
    res.json({ 
        mensaje: "Tarjeta actualizada con éxito", 
        tarjeta: tarjetas[indice] 
    });
});

// 5. DELETE /tarjetas/:id — Eliminar una tarjeta
router.delete("/:id", (req, res) => {
    let id = parseInt(req.params.id);
    let indice = tarjetas.findIndex(t => t.id === id);

    if (indice === -1) {
        return res.status(404).json({ error: "Tarjeta no encontrada" });
    }

    let tarjetaEliminada = tarjetas.splice(indice, 1);
    res.json({ 
        mensaje: "Tarjeta anulada/eliminada con éxito", 
        tarjeta: tarjetaEliminada[0] 
    });
});

// BONUS — GET /tarjetas/tipo/:tipo
router.get("/tipo/:tipo", (req, res) => {
    let tipoRecibido = req.params.tipo.toLowerCase();
    let filtradas = tarjetas.filter(t => t.tipo.toLowerCase() === tipoRecibido);
    res.json(filtradas);
});

module.exports = router;