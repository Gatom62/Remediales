import express from "epxress"

// Enpoints
import juegosRoutes from "./src/routes/juego.js"
import carritosRoutes from "./src/routes/carrito.js"

const app = express()

app.use(express.json())

// Rutas
app.use("/api/juegos", juegosRoutes)
app.use("/api/carritos", carritosRoutes)

export default app