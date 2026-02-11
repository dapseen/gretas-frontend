// Stripe checkout redirect
// We use the checkout URL from the backend instead of redirectToCheckout
// as it's simpler and doesn't require the Stripe.js library to be loaded

export async function redirectToCheckout(checkoutUrl: string): Promise<void> {
  // Simply redirect to the Stripe Checkout URL
  window.location.href = checkoutUrl
}
