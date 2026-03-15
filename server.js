const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());

app.use(express.static(__dirname));

app.get('/mascotas', (req, res) => {
    try {
        const data = fs.readFileSync('mascotas.json', 'utf8');
        const mascotas = JSON.parse(data);

        const nombre = req.query.nombre;
        const rut = req.query.rut;

        if (nombre) {
            const mascotaBuscada = mascotas.find(m => m.nombre === nombre);
            if (mascotaBuscada) {
                res.json(mascotaBuscada);
            } else {
                res.status(404).json({ error: 'No se encontró la mascota' });
            }
        } else if (rut) {
            const mascotasDelRut = mascotas.filter(m => m.rut === rut);
            res.json(mascotasDelRut);
        } else {
            res.json(mascotas);
        }
    } catch (error) {
        res.status(500).json({ error: 'Falló al leer las mascotas' });
    }
});

app.post('/mascotas', (req, res) => {
    try {
        const data = fs.readFileSync('mascotas.json', 'utf8');
        const mascotas = JSON.parse(data);

        const nuevaMascota = req.body;

        mascotas.push(nuevaMascota);

        fs.writeFileSync('mascotas.json', JSON.stringify(mascotas, null, 2));

        res.json({ mensaje: 'Mascota guardada con éxito' });
    } catch (error) {
        res.status(500).json({ error: 'Falló al guardar la mascota' });
    }
});

app.delete('/mascotas', (req, res) => {
    try {
        const data = fs.readFileSync('mascotas.json', 'utf8');
        let mascotas = JSON.parse(data);

        const nombre = req.query.nombre;
        const rut = req.query.rut;

        if (nombre) {
            mascotas = mascotas.filter(m => m.nombre !== nombre);
            fs.writeFileSync('mascotas.json', JSON.stringify(mascotas, null, 2));
            res.json({ mensaje: 'Mascota eliminada por nombre' });
        } else if (rut) {
            mascotas = mascotas.filter(m => m.rut !== rut);
            fs.writeFileSync('mascotas.json', JSON.stringify(mascotas, null, 2));
            res.json({ mensaje: 'Mascotas eliminadas por rut' });
        } else {
            res.status(400).json({ error: 'Por favor, indique nombre o rut para eliminar' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Falló al eliminar la mascota' });
    }
});

app.listen(3000, () => {
    console.log('Servidor web iniciado en el puerto 3000');
    console.log('Puedes entrar en tu navegador a http://localhost:3000');
});
