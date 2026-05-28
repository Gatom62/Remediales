import carritoModel from "../models/carrito.js"
import juegoModel from "../models/juego.js"

const carritoController = {}

// SELECT
carritoController.findCarrito = async (req, res) => {
    try {
        const carritos = await carritoModel.find()

        if (!carritos || carritos.length == 0) {
            return res.status(404).json({message: "No found data"})
        }

    } catch (error) {
        console.error("error"+error);
        return res.status(500).json({message: "Internal server error"})
    }
}

// INSERT
carritoController.insertCarrito = async (req, res) => {
    try {
        
    } catch (error) {
        console.error("error"+error);
        return res.status(500).json({message: "Internal server error"})
    }
}

// UPDATE
carritoController.updateCarrito = async (req, res) => {
    try {
        
    } catch (error) {
        console.error("error"+error);
        return res.status(500).json({message: "Internal server error"})
    }
}

// DELETE
carritoController.deleteCarrito = async (req, res) => {
    try {
        
    } catch (error) {
        console.error("error"+error);
        return res.status(500).json({message: "Internal server error"})
    }
}

export default carritoController