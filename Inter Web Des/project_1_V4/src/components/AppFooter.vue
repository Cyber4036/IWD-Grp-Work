<script setup>
// Reusable Footer Component
</script>

<template>
  <footer class="footer">
    <div class="footer-container">
      <!-- Column 1: Brand Summary -->
      <div class="footer-col">
        <div class="logo">
          <h1>IRMS</h1>
          <span>Iduka Ryajye MS</span>
        </div>
        <p class="footer-description">
          Simplifying inventory management and sales tracking for small and medium businesses.
        </p>
      </div>

      <!-- Column 2: Quick Links -->
      <div class="footer-col">
        <h4>Quick Links</h4>
        <ul>
          <li><router-link to="/">Home</router-link></li>
          <li><router-link to="/products">Products</router-link></li>
          <li><router-link to="/register">Register</router-link></li>
        </ul>
      </div>

      <!-- Column 3: Contact & Support -->
      <div class="footer-col">
        <h4>Contact & Support</h4>
        <ul>
          <li><a href="mailto:support@irms.com">support@irms.com</a></li>
          <li><a href="tel:+250780000000">+250 780 000 000</a></li>
          <li><span>Kigali, Rwanda</span></li>
        </ul>
      </div>
    </div>

    <!-- Bottom Bar: Copyright & Legal -->
    <div class="footer-bottom">
      <p>&copy; 2026 IRMS - Iduka Ryajye MS. All rights reserved.</p>

      <div class="footer-legal">
        <a href="#">Privacy Policy</a>
        <span>•</span>
        <a href="#">Terms and Conditions</a>
      </div>
    </div>
  </footer>
</template>
