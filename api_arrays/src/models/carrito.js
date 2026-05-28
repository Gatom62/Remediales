import mongoose, {Schema, model} from "mongoose";

/**Campos
 * customerId
 * games {
 *  gameId,
 *  quantity,
 *  subtotal
 * }
 * total,
 * status
 */

const carritoSchema = new Schema(
    {
        customerId: {
            type: String
        },
        games: [
            {
                gameId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Juegos"
                },
                quantity: {
                    type: Number
                },
                subtotal: {
                    type: Number
                }
            }
        ],
        total: {
            type: Number
        },
        status: {
            type: Boolean
        }
    },
    {
        timestamps: true,
        strict: false
    }
)

export default model("Carritos", carritoSchema)