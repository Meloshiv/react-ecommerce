const { asyncErrorHandler } = require("../middleware/asyncErrorHandler");
const {
  uploadContentCloudinary,
  deleteContent,
} = require("../middleware/cloudinary");
const { product } = require("../model/product");
const apiFeatures = require("../util/apifeature");
const Errorhandler = require("../util/errorhandler");
//create new  product
const createProduct = asyncErrorHandler(async (req, res) => {
  const { name, stock, description, price, subCategory, category, sizes } =
    req.body;


if(!req?.files){
  return res.status(401).json({ success: false,message:"please provide product file" });
}

  const newProduct = {
    name,
    stock,
    description,
    price,
    subCategory,
    category,
    sizes,
    user: req.User._id,
    images: [],
  };
  console.log(req.files)
  const cloudinaryRes = await uploadContentCloudinary(req.files);
  cloudinaryRes &&
    cloudinaryRes.forEach((val) => {
      newProduct.images.push({
        public_id: val.public_id,
        url: val.url,
      });
    });

  await product.create(newProduct);

  res.json({ success: true, message: "product successfully added" });
});

const getAllProduct = asyncErrorHandler(async (req, res, next) => {
  const apifeatures = new apiFeatures(product.find(), req.query)
    .search()
    .pagination()
    .filter()
    .byPriceSort()
    .byCreateAtSort();

  const totalPages = new apiFeatures(product.find(), req.query)
    .search()
    .filter()
    .byPriceSort();

  const total = await totalPages.query;
  const Product = await apifeatures.query;

  if (!Product || !Product[0]) {
    return next(new Errorhandler("product not found", 404));
  }
  return res.status(200).json({
    products: Product,
    totalPages: Math.ceil(total.length / req.query.limit),
  });
});

//product details
const singleProductDetails = asyncErrorHandler(async (req, res, next) => {
  const productdetails = await product.findById(req.params["id"]);
  if (!productdetails) {
    return next(new Errorhandler("product not found", 404));
  }
  return res.status(200).json({ success: true, productdetails });
});

//update product

const updateProduct = asyncErrorHandler(async (req, res, next) => {

  
  let result = await product.findById(req.params["id"]);

  if (!result) {
    return next(new Errorhandler("Product not found", 404));
  }

  if (req.files?.length) {
    if (!Array.isArray(req.body.images)) {
      req.body.images = [];
    }
    const cloudinaryRes = await uploadContentCloudinary(req.files);
    if (cloudinaryRes) {
      cloudinaryRes.forEach((val) => {
        req.body.images.push({
          public_id: val.public_id,
          url: val.url,
        });
      });

      if (cloudinaryRes.length) {
        const publicIds = [];
        result.images.forEach((image) => {
          publicIds.push(image.public_id);
        });
        await deleteContent(publicIds);
      }
    }
  }

  result.set(req.body);
  await result.save();

  return res.status(200).json({
    success: true,
    message: "Product successfully updated",
  });
});

// delete product
const deleteProduct = asyncErrorHandler(async (req, res, next) => {
  let result = await product.findOne({ _id: req.params["id"] });

  if (!result) {
    return next(new Errorhandler("Product not found", 404));
  }

  if (result.images?.length) {
    const publicIds = [];
    result.images.forEach((image) => {
      publicIds.push(image.public_id);
    });

    await deleteContent(publicIds);
  }

  await result.deleteOne();

  return res
    .status(200)
    .json({ success: true, message: "Product successfully deleted" });
});

const createProductRewies = asyncErrorHandler(async (req, res, next) => {
  const { comment, rating, title } = req.body;
  const review = {
    userId: req.User._id,
    name: req.User.name,
    rating: Number(rating),
    comment,
    title,
  };

  const Product = await product.findOne({ _id: req.params.id });
  if (!Product) {
    return next(new Errorhandler("product not found", 404));
  }
  const isrewies = Product.reviews.find((rev) => {
    return rev.userId.toString() === req.User.id;
  });

  if (isrewies) {
    Product.reviews.forEach((rev) => {
      if (rev.userId.toString() === req.User.id) {
        rev.comment = review.comment;
        rev.rating = review.rating;
        rev.title = review.title;
      }
    });
  } else {
    Product.reviews.push(review);
    //add to the array of reviews for this particular product
  }
  Product.numOfReviews = Product.reviews.length;
  let avg = 0;
  Product.reviews.forEach((rev) => {
    return (avg += rev.rating);
  });

  Product.ratings = avg / Product.reviews.length;
  await Product.save();
  res.status(201).json({ success: true, message: "Review Added succefully" });
});

const getAllReviews = asyncErrorHandler(async (req, res, next) => {
  const Product = await product.findById(req.params.id);
  if (!Product) {
    return next(new Errorhandler("product not found", 404));
  }
  res.status(201).json({ success: true, data: Product.reviews });
});
const deleteReviews = asyncErrorHandler(async (req, res, next) => {
  const Product = await product.findById(req.params.id);
  if (!Product) {
    return next(new Errorhandler("product not found", 404));
  }

  const reviews = Product.reviews.filter((value) => {
    return value._id.toString() !== req.query.id;
  });

  Product.reviews = reviews;
  Product.numOfReviews = Product.reviews.length;

  let avg = 0;
  Product.reviews.forEach((rev) => {
    return (avg += rev.rating);
  });

  Product.ratings = Product.reviews.length ? avg / Product.reviews.length : 0;
  await Product.save();
  res.status(201).json({ success: true, message: "Review succefylly deleted" });
});

const latestProduct = asyncErrorHandler(async (req, res, next) => {
  const products = await product.find().sort({ createAt: -1 }).limit(20);

  if (!product) {
    return next(new Errorhandler("product not found", 404));
  }
  res.status(201).json({ success: true, products });
});

module.exports = {
  createProduct,
  getAllProduct,
  updateProduct,
  deleteProduct,
  singleProductDetails,
  createProductRewies,
  getAllReviews,
  deleteReviews,
  latestProduct,
};
