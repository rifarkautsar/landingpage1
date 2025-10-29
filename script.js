let menu = document.getElementById('menu');
let menuContent = document.getElementById('menu-content');

menu.addEventListener('click', function() {
    if (menuContent.style.display === 'block') {
      menuContent.style.display = 'none';
    } else {
      menuContent.style.display = 'block';
    }
  });
  
  // Menyembunyikan menu jika mengklik di luar menu
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target) && !menuContent.contains(event.target)) {
      menuContent.style.display = 'none';
    }
  })

  function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
  }