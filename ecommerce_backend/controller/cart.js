const { asyncErrorHandler } = require("../middleware/asyncErrorHandler");
const { cart } = require("../model/cart");
const Errorhandler = require("../util/errorhandler");
const addProductToCart = asyncErrorHandler(async (req, res, next) => {
  if (!req.body.productId || !req.body.productQuantity) {
    return next(new Errorhandler("Please provide all information", 400));
  }
  const product = {
    productId: req.body.productId,
    productQuantity: req.body.productQuantity,
    size: req.body.size,
  };


  const Cart = await cart.findOne({ userId: req.User._id });
  if (Cart) {
    const index = Cart.cartItem.findIndex((value) => {
      return (
        value.productId.toString() == product.productId &&
        value.size == product.size
      );
    });

    if (index >= 0) {
      
      Cart.cartItem[index].productQuantity = parseInt(product.productQuantity);
      Cart.cartItem[index].size = product.size;


    } else {
      Cart.cartItem.push(product);
    }
    Cart.save();
  } else {
    await cart.create({
      userId: req.User._id,
      cartItem: product,
    });
  }

  res.status(201).json({
    success: true,
    message: "Added to the cart",
  });
});

const clearCart = asyncErrorHandler(async (req, res, next) => {
  try {
    const Cart = await cart.deleteOne({ userId: req.User._id });

    if (!Cart) {
      return next(new Errorhandler("Cart is empty", 402));
    }
  } catch (error) {
    return next(new Errorhandler(error.message));
  }
  res.status(201).json({
    success: true,
  });
});
const getAllcartItem = asyncErrorHandler(async (req, res, next) => {
  const Product = await cart
    .findOne({ userId: req.User._id }, { _id: 0, userId: 0 })
    .populate("cartItem.productId");

  if (!Product) {
    return next(new Errorhandler("your cart is empty", 201));
  }
  res.status(201).json({ success: true, data: Product });
});

const detletCartItem = asyncErrorHandler(async (req, res, next) => {
  await cart.updateOne(
    { userId: req.User._id },
    {
      $pull: {
        cartItem: {
          productId: req.params.id,
        },
      },
    }
  );

  res.status(201).json({
    success: true,
    message: "product successfully delete ",
  });
});
const updateProductQuantity = asyncErrorHandler(async (req, res, next) => {
  const product = await cart.findOne({ userId: req.User._id });

  for (let j = 0; j < product.cartItem.length; j++) {
    if (product.cartItem[j].productId == req.body.productId) {
      product.cartItem[j].productQuantity = req.body.productQuantity;
      break;
    }
  }

  await product.save();

  res.status(201).json({
    success: true,
    message: "you've change product quantity successfully",
  });
});

module.exports = {
  addProductToCart,
  getAllcartItem,
  detletCartItem,
  updateProductQuantity,
  clearCart,
};
