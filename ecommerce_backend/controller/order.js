const Order = require("../model/order");
const { asyncErrorHandler } = require("../middleware/asyncErrorHandler");
const { product } = require("../model/product");
const Errorhandler = require("../util/errorhandler");
const order = require("../model/order");
const { SchemaTypeOptions } = require("mongoose");

const newOrder = asyncErrorHandler(async (req, res, next) => {
  const { shippingInfo, orderItems, paymentInfo } = req.body;

  if (!shippingInfo || !orderItems || !paymentInfo) {
    return next(new Errorhandler("please provide valid information"));
  }
  await Order.create({
    shippingInfo,
    orderItems,
    paymentInfo,
    user: req.User.id,
  });
  res.status(201).json({
    success: true,
    message: "your order is successfully place",
  });
});

//user
const getSingleOrder = asyncErrorHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id).populate(
    "user",
    "name email"
  );
  if (!order) {
    return next(new Errorhandler("No such order found", 404));
  }
  res.status(201).json({ success: true, data: order });
});

//user
const getMayOrder = asyncErrorHandler(async (req, res, next) => {
  const order = await Order.find({ user: req.User._id });
  res.status(201).json({ success: true, data: order });
});

//admin get all order
const getAllOrder = asyncErrorHandler(async (req, res, next) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = limit * (page - 1);

  const totalPages = await Order.find().count();

  const orders = await Order.aggregate([
    {
      $lookup: {
        from: "users",
        localField: "user",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $addFields: {
        totalItems: {
          $sum: "$orderItems.quantity",
        },
        totalPrice: "$paymentInfo.totalPrice",
        avatar: {
          $arrayElemAt: ["$user.avatar", 0],
        },
        name: {
          $arrayElemAt: ["$user.name", 0],
        },
      },
    },
    {
      $project: {
        _id: 1,
        avatar: 1,
        totalItems: 1,
        totalPrice: 1,
        orderStatus: 1,
      },
    },

    {
      $sort: {
        createAt: -1,
      },
    },
    {
      $skip: skip,
    },
    {
      $limit: limit,
    },
  ]);
  res.status(201).json({
    success: true,
    data: orders,
    totalPages: Math.ceil(totalPages / limit),
  });
});

const cancelOrder = asyncErrorHandler(async (req, res, next) => {});

//update order status admin

const updateOrder = asyncErrorHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id);

  if (order.orderStatus === "Delivered") {
    return next(new Errorhandler("You have already delivered this order"));
  }
  order.orderItems.forEach(async (order) => {
    await updateStock(order.product, order.quantity);
  });

  order.orderStatus = req.body.status;
  if (req.body.status === "Delivered") {
    order.paymentInfo.deliveredAt = Date.now();
  }
  await order.save({ validateBeforeSave: false });
  res.status(201).json({ success: true, message:"order status successfully changed" });
});

//delete order
const deleteOrder = asyncErrorHandler(async (req, res, next) => {
  const order = await Order.findOneAndRemove(req.params.id);
  if (!order) {
    return next(new Errorhandler("No such order found", 404));
  }
  res.status(201).json({ success: true, message: "order successfully deleted" });
});


async function updateStock(id, quantity) {

  const Product = await product.findById(id);

  Product.stock -= quantity;
  await Product.save({ validateBeforeSave: false });
}
module.exports = {
  getMayOrder,
  newOrder,
  getSingleOrder,
  getAllOrder,
  deleteOrder,
  updateOrder,
};
