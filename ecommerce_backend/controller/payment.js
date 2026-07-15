const { asyncErrorHandler } = require("../middleware/asyncErrorHandler");

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

const createPaymentIntent = asyncErrorHandler(async (req, res) => {
  const { amount, name, phone, address, currency } = req.body;


  let shippingAddress = {
    name: name,
    phone: phone,
    address: {
      line1: address.line1,
      postal_code: address.postal_code,
      city: address.city,
      state: address.state,
      country: address.country,
    },
  };

 // Check if the currency is INR
 if (address.country.toLowerCase() === 'india') {
  // For transactions in India, set the country to something other than India
  shippingAddress.address.country = 'US'; // For example, setting the country to the United States
}
  const paymentIntent = await stripe.paymentIntents.create({
    description: "online cloth shopping",
    shipping: shippingAddress,
    amount: amount * 100,
    currency: "inr",
    payment_method_types: ["card"],
  });
  console.log(paymentIntent)
  
  res.status(201).json({
    success: true,
    client_secret: paymentIntent.client_secret,
  });
});

module.exports=createPaymentIntent