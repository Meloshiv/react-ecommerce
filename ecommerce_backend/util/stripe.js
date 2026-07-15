const { CurrencyCodes } = require('validator/lib/isISO4217');
const { product } = require('../model/product');


const HandlePayment=async()=>{

  const session = await stripe.checkout.sessions.create({
    line_items: [
        {
          price_data: {
            unit_amount: 2000,
            product_data: {
              name: 'T-shirt',
              
            },
            currency: 'INR',
          },
          quantity: 1,
        },
      ],
    mode: 'payment',
    success_url: `${YOUR_DOMAIN}/success.html`,
    cancel_url: `${YOUR_DOMAIN}/cancel.html`,
  });

 
};


module.exports= HandlePayment;