/**
 * Fly Bird Media - Analytics & dataLayer Tracking Helper
 * Only active in Production when GTM is configured.
 */

window.dataLayer = window.dataLayer || [];

const tracking = {
  // Lead Generation (e.g. contact forms, quote requests)
  generateLead: function(formName, additionalData = {}) {
    window.dataLayer.push({
      event: 'generate_lead',
      form_name: formName,
      ...additionalData
    });
  },

  // WhatsApp click tracking
  clickWhatsApp: function(location = 'header') {
    window.dataLayer.push({
      event: 'click_whatsapp',
      button_location: location
    });
  },

  // Phone call click tracking
  clickCall: function(location = 'header') {
    window.dataLayer.push({
      event: 'click_call',
      button_location: location
    });
  },

  // E-commerce: View Item
  viewItem: function(item) {
    window.dataLayer.push({ ecommerce: null }); // Clear previous
    window.dataLayer.push({
      event: 'view_item',
      ecommerce: {
        currency: 'INR',
        value: item.price || 0,
        items: [item]
      }
    });
  },

  // E-commerce: Add to Cart
  addToCart: function(item, quantity = 1) {
    window.dataLayer.push({ ecommerce: null });
    window.dataLayer.push({
      event: 'add_to_cart',
      ecommerce: {
        currency: 'INR',
        value: (item.price || 0) * quantity,
        items: [{ ...item, quantity: quantity }]
      }
    });
  },

  // E-commerce: Begin Checkout
  beginCheckout: function(cartItems, cartTotal) {
    window.dataLayer.push({ ecommerce: null });
    window.dataLayer.push({
      event: 'begin_checkout',
      ecommerce: {
        currency: 'INR',
        value: cartTotal,
        items: cartItems
      }
    });
  },

  // E-commerce: Purchase
  purchase: function(transactionId, cartTotal, cartItems) {
    window.dataLayer.push({ ecommerce: null });
    window.dataLayer.push({
      event: 'purchase',
      ecommerce: {
        transaction_id: transactionId,
        currency: 'INR',
        value: cartTotal,
        items: cartItems
      }
    });
  }
};

// Automatic listener for click-to-call and WhatsApp links
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="tel:"]').forEach(el => {
    el.addEventListener('click', () => {
      const location = el.getAttribute('data-track-location') || 'page_link';
      tracking.clickCall(location);
    });
  });

  document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp.com"]').forEach(el => {
    el.addEventListener('click', () => {
      const location = el.getAttribute('data-track-location') || 'page_link';
      tracking.clickWhatsApp(location);
    });
  });
});
