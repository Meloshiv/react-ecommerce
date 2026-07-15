const mongoose = require("mongoose");

const productschema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please Enter product Name"],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "Please Enter product description"],
  },
  price: {
    type: Number,
    required: [true, "please Enter Product Price"],
    maxlength: [10, "Price Cannot excide 10 character"],
  },
  sizes: {
    type: Array,
    required: [true, "please provide product sizes"],
  },
  ratings: {
    type: Number,
    default: 0,
  },
  images: [
    {
      public_id: {
        type: String,
        required: true,
      },
      url: {
        type: String,
        required: true,
      },
    },
  ],
  user: {
    type: mongoose.Schema.ObjectId,
    ref: "user",
    required: true,
  },
  category: {
    type: String,
    required: [true, "Please Select Category"],
    required: true,
  },
  subCategory: {
    type: String,
    required: [true, "Please Select Category"],
    required: true,
  },
  stock: {
    type: Number,
    default: 1,
  },
  numOfReviews: {
    type: Number,
    default: 0,
  },
  reviews: [
    {
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: [true, "Review User Id is Required"],
      },

      name: {
        type: String,
        required: true,
      },
      rating: {
        type: Number,
        required: true,
        validate: {
          validator: function () {
            return this.rating >= 1 && this.rating <= 5;
          },
        },
      },
      comment: {
        type: String,
        required: true,
      },
      title: {
        type: String,
        required: true,
      },
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

exports.product = mongoose.model("product", productschema);
