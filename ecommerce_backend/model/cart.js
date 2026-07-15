const mongoose = require("mongoose");
const cartSchema = mongoose.Schema({
  userId: {
    type: mongoose.Schema.ObjectId,
    ref: "user",
    required: true,
  },
  cartItem: [
    {
      productId: {
        type: mongoose.Schema.ObjectId,
        ref: "product",
        required: true,
      },
      productQuantity: {
        type: Number,
        required: true,
        default:1
      },
      size:{
        type:String,
        required:true
        
      }
    },
  ],
});
exports.cart=mongoose.model('cart',cartSchema)

