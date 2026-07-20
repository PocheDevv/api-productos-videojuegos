# Empirea Games API

API REST para el CRUD de productos de una tienda de videojuegos, desarrollada como PA3 del curso de Desarrollo Web Avanzado (ISIL). Construida con Node.js, Express y MongoDB (driver nativo).

## Requisitos

- Node.js 18+
- MongoDB corriendo localmente (o una cadena de conexión a MongoDB Atlas)

## Instalación

```bash
npm install
```

Crea un archivo `.env` en la raíz (puedes copiar `.env.example`):

```bash
cp .env.example .env
```

```
MONGO_URI=mongodb://localhost:27017
DB_NAME=ecommerce-isil
PORT=3000
```

## Uso

```bash
npm run dev     # con nodemon
npm start        # sin nodemon
```

El servidor queda disponible en `http://localhost:3000`.

## Endpoints

| Método | Ruta               | Descripción                  |
|--------|---------------------|-------------------------------|
| POST   | `/productos`         | Crear un nuevo producto       |
| GET    | `/productos`         | Listar todos los productos    |
| GET    | `/productos/:id`     | Obtener el detalle de un producto |
| PUT    | `/productos/:id`     | Actualizar un producto        |
| DELETE | `/productos/:id`     | Eliminar un producto          |

### Modelo de producto

```json
{
  "nombre": "The Last of Us Part II",
  "precio": 199.9,
  "stock": 15,
  "categoria": "PS4"
}
```

### Ejemplo: crear un producto

```bash
curl -X POST http://localhost:3000/productos \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Elden Ring","precio":249.9,"stock":10,"categoria":"PC"}'
```

## Estructura del proyecto

```
Proyecto/
├── src/
│   ├── app.js              # Punto de entrada y configuración de Express
│   ├── config/
│   │   └── db.js            # Conexión a MongoDB
│   └── routes/
│       └── productos.js     # Rutas del CRUD de productos
├── .env.example
├── package.json
└── README.md
```
