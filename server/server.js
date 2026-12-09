const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Base de datos temporal de libros
const libros = [
    {
        id: 1,
        titulo: 'Clean Code',
        autor: 'Robert C. Martin',
        descripcion: 'Guía para escribir código limpio y mantenible.'
    },
    {
        id: 2,
        titulo: 'Python Crash Course',
        autor: 'Eric Matthes',
        descripcion: 'Introducción práctica a la programación con Python.'
    },
    {
        id: 3,
        titulo: 'The Web Application Hacker Handbook',
        autor: 'Dafydd Stuttard',
        descripcion: 'Libro sobre seguridad de aplicaciones web.'
    },
    {
        id: 4,
        titulo: 'Database System Concepts',
        autor: 'Abraham Silberschatz',
        descripcion: 'Fundamentos de bases de datos.'
    },
    {
        id: 5,
        titulo: 'Computer Networking',
        autor: 'James Kurose',
        descripcion: 'Principios de redes informáticas.'
    },
    {
        id: 6,
        titulo: 'JavaScript: The Good Parts',
        autor: 'Douglas Crockford',
        descripcion: 'Conceptos fundamentales de JavaScript.'
    }
];

// Servicio GET con filtrado por QueryString
app.get('/api/libros', (req, res) => {

    const termino = (req.query.q || '').toLowerCase().trim();

    const resultados = libros.filter(libro =>
        libro.titulo.toLowerCase().includes(termino) ||
        libro.autor.toLowerCase().includes(termino) ||
        libro.descripcion.toLowerCase().includes(termino)
    );

    res.json(resultados);
});

// Ruta principal
app.get('/', (req, res) => {
    res.send('API de libros funcionando correctamente');
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});