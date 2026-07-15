const { asyncErrorHandler } = require("../middleware/asyncErrorHandler");
// admin dashboard
const { user } = require("../model/user");
const order = require("../model/order");
const { product } = require("../model/product");

const calculatePercentage = require("../util/calculatePercentage");

const analyses = asyncErrorHandler(async (req, res, next) => {
  const today = new Date();

  const firstDateOfCurrentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const lastDateOfCurrentMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0, 23, 59, 59, 999); // Full last day

  const firstDateOfPreviousMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
  const lastDateOfPreviousMonth = new Date(today.getFullYear(), today.getMonth(), 0, 23, 59, 59, 999); // Full last day of previous month

  try {
    const currentRevenue = await order.aggregate([
      {
        $match: {
          createdAt: {
            $gte: firstDateOfCurrentMonth,
            $lte: lastDateOfCurrentMonth,
          },
        },
      },
      {
        $unwind: "$paymentInfo",
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$paymentInfo.totalPrice" },
          currentTransaction: { $sum: 1 },
        },
      },
    ]);

    const previousRevenue = await order.aggregate([
      {
        $match: {
          createdAt: {
            $gte: firstDateOfPreviousMonth,
            $lte: lastDateOfPreviousMonth,
          },
        },
      },
      {
        $unwind: "$paymentInfo",
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$paymentInfo.totalPrice" },
          previousTransaction: { $sum: 1 },
        },
      },
    ]);

    const currentUser = await user.find({
      createdAt: {
        $gte: firstDateOfCurrentMonth,
        $lte: lastDateOfCurrentMonth,
      },
    });

    const previousUser = await user.find({
      createdAt: {
        $gte: firstDateOfPreviousMonth,
        $lte: lastDateOfPreviousMonth,
      },
    });

    const previousProducts = await product.aggregate([
      {
        $match: {
          createdAt: {
            $gte: firstDateOfPreviousMonth,
            $lte: lastDateOfPreviousMonth,
          },
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$price" },
          totalProduct: { $sum: 1 },
        },
      },
    ]);

    const currentProducts = await product.aggregate([
      {
        $match: {
          createdAt: {
            $gte: firstDateOfCurrentMonth,
            $lte: lastDateOfCurrentMonth,
          },
        },
      },
      {
        $group: {
          _id: null,
          totalPrice: { $sum: "$price" },
          totalProduct: { $sum: 1 },
        },
      },
    ]);

    const revenuePer = calculatePercentage(
      currentRevenue[0]?.total || 0,
      previousRevenue[0]?.total || 0
    );

    const userPer = calculatePercentage(
      currentUser.length,
      previousUser.length
    );

    const transactionPer = calculatePercentage(
      currentRevenue[0]?.currentTransaction || 0,
      previousRevenue[0]?.previousTransaction || 0
    );

    const productPer = calculatePercentage(
      currentProducts[0]?.totalProduct || 0,
      previousProducts[0]?.totalProduct || 0
    );

    const twelveMonthsAgo = new Date(today.getFullYear(), today.getMonth() - 11, 1);
    const twelveMonthData = await order.aggregate([
      {
        $match: {
          createdAt: { $gte: twelveMonthsAgo },
        },
      },
      {
        $unwind: "$paymentInfo",
      },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          totalRevenue: { $sum: "$paymentInfo.totalPrice" },
          totalTransactions: { $sum: 1 },
        },
      },
      {
        $sort: {
          "_id.year": 1,
          "_id.month": 1,
        },
      },
    ]);
console.log(twelveMonthData)
    const twelveMonthRevenue = new Array(12).fill(0);
    const twelveMonthTransaction = new Array(12).fill(0);

    twelveMonthData.forEach((data) => {
      const monthIndex = data._id.month - 1;
      twelveMonthRevenue[monthIndex] = data.totalRevenue;
      twelveMonthTransaction[monthIndex] = data.totalTransactions;
    });
    console.log(twelveMonthTransaction)

    const stat = {
      currentRevenue: currentRevenue[0]?.total || 0,
      currentProducts: currentProducts[0]?.totalProduct || 0,
      currentUser: currentUser.length,
      currentTransaction: currentRevenue[0]?.currentTransaction || 0,
      revenuePer,
      userPer,
      transactionPer,
      productPer,
      twelveMonthRevenue,
      twelveMonthTransaction,
    };

    res.status(200).json({
      success: true,
      stat,
    });
  } catch (error) {
    next(error); // Pass the error to the error handler
  }
});


module.exports = {
  analyses,
};
