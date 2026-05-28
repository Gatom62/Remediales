import {v2 as cloudinary} from "cloudinary"
import juegoModel from "../models/juego.js"

const juegosController = {}

// SELECT
juegosController.getJuegos = async (req, res) => {
    try {
        const juegos = await juegoModel.find()

        if (!juegos || juegos.length == 0) {
            return res.status(404).json({message: "Not found data"})
        }

        res.json(juegos)
    } catch (error) {
        console.error("error" + error);
        return res.status(500).json({message: "Internal server errro"})
    }
}

// INSERT
juegosController.insertJuego = async (req, res) => {
    try {
        // Solicitamos los datos
        if (!req.file) {
            return res.status(400).json({message: "No se subio ninguna imagen"})
        }

        const {title,
developer,
genre,
price,
rating,
available,
plataforms} = req.body

        const newJuego = new juegoModel({
            title,
developer,
genre,
image: req.file.path,
public_id: req.file.filename,
price,
rating,
available,
plataforms,
        })

        await newJuego.save()

        return res.status(200).json({message: "Juego guardado", data: newJuego})
        
    } catch (error) {
        console.error("error" + error);
        return res.status(500).json({message: "Internal server errro"})
    }
}

// DELETE
juegosController.deleteJuego = async (req, res) => {
    try {
        // Solicitamos los datos
        const { id } = req.params

        const juegoFound = await juegoModel.findById(id)

        await cloudinary.uploader.destroy(juegoFound.public_id)

        await juegoModel.findByIdAndDelete()

        return res.status(200).json({message: "Juego eliminado"})
    } catch (error) {
        console.error("error" + error);
        return res.status(500).json({message: "Internal server errro"})
    }
}

// UPDATE
juegosController.updateJuego = async (req, res) => {
    try {
        // Solicitamos los datos
        const { id } = req.params
        const {title,
developer,
genre,
price,
rating,
available,
plataforms} = req.body

        const juegoFound = await juegoModel.findById(id)
        
        if (!juegoFound) {
            return res.status(404).json({message: "Not found data"})
        }

        const updateData = {
            title,
developer,
genre,
price,
rating,
available,
plataforms
        }

        if (req.file) {
            if (juegoFound.public_id) {
                await cloudinary.uploader.destroy(juegoFound.public_id)
            }

            updateData.public_id = req.file.filename
            updateData.image = req.file.path;
        }

        const updateJuego = await juegoModel.findByIdAndUpdate(
            id,
            updateData, {
                new: true
            }
        )

        return res.status(200).json({message: "Juego actualizado", data: updateJuego})

    } catch (error) {
        console.error("error" + error);
        return res.status(500).json({message: "Internal server errro"})
    }
}

export default juegosController