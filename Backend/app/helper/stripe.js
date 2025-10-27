// const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
// const stripePublishable = require("stripe")(process.env.STRIPE_PUBLISHABLE_KEY);


// class StripePayment {

//     async createCustomer(params) {
//         try {
//             const stripeCustomer = await stripe.customers.create({
//                 email: params.email,
//                 name: params.fullName,
//                 phone: params.phone,
//             });

//             return stripeCustomer;
//         }
//         catch (e) {
//             console.log("createCustomer error :- ", e.message);
//             throw e;
//         }
//     };



//     async createPaymentMethod(cardNumber, expiryMonth, expiryYear, cvv) {
//         try {
//             const paymentMethod = await stripePublishable.paymentMethods.create({
//                 type: 'card',
//                 card: {
//                     number: cardNumber,
//                     exp_month: parseInt(expiryMonth),
//                     exp_year: parseInt(expiryYear),
//                     cvc: cvv,
//                 },
//             });

//             return paymentMethod;
//         } catch (e) {
//             console.log("createPaymentMethod error :- ", e.message);
//             return false;
//         }
//     };



//     async customerPaymentMethodAttach(payment_method, customer_id) {
//         try {
//             const customer = await stripe.paymentMethods.attach(payment_method,
//                 {
//                     customer: customer_id,
//                 }
//             );

//             return customer;
//         } catch (e) {
//             console.log("customerPaymentMethodAttach error :- ", e.message);
//             return false;
//         }
//     };



//     async createPaymentIntent(amount, customer_id, payment_method) {
//         try {
//             let payableAmount = parseInt(parseFloat((amount) * 100).toFixed(2));

//             const paymentIntent = await stripe.paymentIntents.create({
//                 amount: payableAmount,
//                 currency: 'usd',
//                 confirm: true,
//                 off_session: true,
//                 customer: customer_id,
//                 payment_method: payment_method
//             });

//             return paymentIntent;

//         } catch (e) {
//             console.log("createPaymentIntent error :- ", e.message);
//             return false;
//         }
//     };

// };

// module.exports = new StripePayment();

// app/helper/stripe.js

class StripePayment {
  async createCustomer(params) {
    // Dummy response instead of calling Stripe
    return { id: "dummy_customer_id", ...params };
  }
}

module.exports = new StripePayment();
