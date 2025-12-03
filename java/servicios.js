//hamburguesa//
// Obtener elementos
const hamburger = document.getElementById('hamburger');
const navList = document.getElementById('nav-list');

// Agregar evento para abrir/cerrar el menú
hamburger.addEventListener('click', () => {
    navList.classList.toggle('active'); // Agrega o elimina la clase 'active'
});

//                                                      aniamcion invertido                              
document.addEventListener('DOMContentLoaded', () => {
  // Tomamos TODOS los bloques (normales e invertidos)
  const sections = document.querySelectorAll('.container, .container-invertido');

  // Preparamos direcciones y orden sin tocar tu CSS original
  sections.forEach(sec => {
    if (sec.classList.contains('container')) {
      // Texto izq → entra desde la izquierda (primero)
      const text  = sec.querySelector('.text-side');
      const image = sec.querySelector('.image-side');

      if (text)  { text.classList.add('reveal','from-left');  text.style.transitionDelay = '0ms'; }
      if (image) { image.classList.add('reveal','from-right'); image.style.transitionDelay = '120ms'; }

    } else {
      // Invertido: primero TEXTO (desde la derecha), luego IMAGEN (desde la izquierda)
      const text  = sec.querySelector('.text-side-invertido');
      const image = sec.querySelector('.image-side-invertido');

      if (text)  { text.classList.add('reveal','from-right'); text.style.transitionDelay = '0ms'; }
      if (image) { image.classList.add('reveal','from-left');  image.style.transitionDelay = '120ms'; }
    }
  });

  // Disparamos la aparición cuando la sección entra al viewport
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));
      io.unobserve(entry.target);
    });
  }, { threshold: 0.25 });

  sections.forEach(sec => io.observe(sec));
});