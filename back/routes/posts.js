const express = require('express');
const axios = require('axios');
const router = express.Router();

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

//  todos los posts
router.get('/', async (req, res) => {
    try {
        const resp = await axios.get(API_URL);
        res.json(resp.data);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Error obteniendo posts' });
    }
});

// Obtener 1 post por id
router.get('/:id', async (req, res) => {
    try {
        const resp = await axios.get(`${API_URL}/${req.params.id}`);
        res.json(resp.data);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Error obteniendo post' });
    }
});

// Crear post
router.post('/', async (req, res) => {
    try {
        const resp = await axios.post(API_URL, req.body);
        res.status(201).json(resp.data);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Error creando post' });
    }
});

// Actualizar
router.put('/:id', async (req, res) => {
    try {
        const resp = await axios.put(`${API_URL}/${req.params.id}`, req.body);
        res.json(resp.data);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Error actualizando post' });
    }
});

// Eliminar
router.delete('/:id', async (req, res) => {
    try {
        await axios.delete(`${API_URL}/${req.params.id}`);
        res.json({ message: 'Post eliminado' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Error eliminando post' });
    }
});

module.exports = router;
