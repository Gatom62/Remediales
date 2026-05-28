import mongoose, {Schema, model} from "mongoose";

/** Campos
 * title
 * developer
 * genre
 * image
 * public_id
 * price
 * rating
 * available
 * plataforms{
 *  name
 * }
 */

const juegoSchema = new Schema(
    {
        title: {
            type: String
        },
        developer: {
            type: String
        },
        genre: {
            type: String
        },
        image: {
            type: String
        },
        public_id: {
            type: String
        },
        price: {
            type: Number
        },
        rating: {
            type: Number
        },
        avaiable: {
            type: Boolean
        },
        plataforms: [
            {
                name: {
                    type: Strgin
                }
            }
        ]
    },
    {
        timeseries: true,
        strict: false
    }
)

export default model("Juegos", juegoSchema)