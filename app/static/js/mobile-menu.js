// mobile-menu.js - Mobile navigation drawer toggle
document.addEventListener('DOMContentLoaded', function() {
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      mobileBtn.classList.toggle('active');
      mobileMenu.classList.toggle('active');
    });
    document.addEventListener('click', function(e) {
      if (!mobileMenu.contains(e.target) && !mobileBtn.contains(e.target)) {
        mobileBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
      }
    });
  }
});
