let awan1 = document.getElementsByClassName("awan1")[0];
let awan2 = document.getElementsByClassName("awan2")[0];
let awan3 = document.getElementsByClassName("awan3")[0];
let awan4 = document.getElementsByClassName("awan4")[0];
let awan5 = document.getElementsByClassName("awan5")[0];
let awan6 = document.getElementsByClassName("awan6")[0];
let awan7 = document.getElementsByClassName("awan7")[0];
let awan8 = document.getElementsByClassName("awan8")[0];
let awan9 = document.getElementsByClassName("awan9")[0];
let judul = document.getElementsByClassName("judul")[0];
let pohon = document.getElementsByClassName("pohon")[0];
let gunung = document.getElementsByClassName("gunung")[0];
let profile = document.getElementById('profile');
let menu = document.getElementById('menu');

window.addEventListener('scroll', function(){
    let value = window.scrollY;
    console.log(value + 'px');
    // Batas maksimal scroll untuk transformasi judul
    let maxScroll = 1700; // sesuaikan dengan kebutuhanmu

    if (value > 200 && value < maxScroll) {
      if (value <= 290) {
          let rotationValue = (value - 200) * 0.8;
          judul.style.transform = `rotate(${rotationValue}deg)`;
          judul.style.transformOrigin = 'bottom left';
      } else {
          // Kecepatan bertambah secara progresif (misal: quadratic)
          let translateValue = Math.pow((value - 90) * 0.05, 1.645); // percepat progresif
          judul.style.transform = `rotate(90deg) translateX(${translateValue}px)`;
          judul.style.transformOrigin = 'bottom left';
      }
  } else if (value >= maxScroll) {
      judul.style.transform = `rotate(90deg) translateX(${(maxScroll - 90) * 0.2}px)`;
  } else {
      judul.style.transform = `rotate(0deg)`;
  }
  
    awan1.style.left = value * -0.5 + 'px';
    awan2.style.left = value * -0.5 + 'px';
    awan3.style.left = value * -0.5 + 'px';
    awan4.style.left = value * -0.5 + 'px';
    awan5.style.left = value * -0.5 + 'px';
    awan6.style.left = value * 0.5 + 'px';
    awan7.style.left = value * 0.5 + 'px';
    awan8.style.left = value * 0.5 + 'px';
    awan9.style.left = value * -0.5 + 'px';

})
profile.addEventListener('click', function() {
  if (menu.style.display === 'block') {
    menu.style.display = 'none';
  } else {
    menu.style.display = 'block';
  }
});

// Menyembunyikan menu jika mengklik di luar menu
document.addEventListener('click', (event) => {
  if (!profile.contains(event.target) && !menu.contains(event.target)) {
    menu.style.display = 'none';
  }
})