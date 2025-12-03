//hamburguesa//
// Obtener elementos
const hamburger = document.getElementById('hamburger');
const navList = document.getElementById('nav-list');

// Agregar evento para abrir/cerrar el menú
hamburger.addEventListener('click', () => {
    navList.classList.toggle('active'); // Agrega o elimina la clase 'active'
});

  document.addEventListener('DOMContentLoaded', function () {
    const wrapper = document.querySelector('.map-btn-wrapper');
    const btn = wrapper?.querySelector('.map-btn');
    const url = wrapper?.getAttribute('data-url');

    if (btn && url) {
      btn.addEventListener('click', () => window.open(url, '_blank'));
    }
  });
  //                      desplegable               //
document.addEventListener('DOMContentLoaded', function () {
  // Seleccionar todas las tarjetas con la clase "reveal"
  const elements = document.querySelectorAll('.reveal');
  
  // Activar animaciones cuando entren en vista
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target); // Deja de observar una vez que se activó la animación
      }
    });
  }, { threshold: 0.3 }); // Cuando el 30% del elemento esté visible

  // Aplicar el observer a las tarjetas
  elements.forEach(el => observer.observe(el));

  // Añadir un retraso para cada tarjeta para hacer la animación más secuencial
  const infoCards = document.querySelectorAll('.info-card');
  infoCards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('show');
    }, index * 500); // Retraso de 500ms entre cada tarjeta
  });
});

//                         redes//
document.addEventListener('DOMContentLoaded', function () {
  // Asegura que la sección de contacto sea animada con el efecto
  const elements = document.querySelectorAll('.reveal');
  
  // Activar animaciones cuando entren en vista
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  // Aplicar el observer a los elementos de contacto
  elements.forEach(el => observer.observe(el));
});
//                        formulario //
document.addEventListener('DOMContentLoaded', function () {
  // Asegura que el formulario sea animado con el efecto
  const formElements = document.querySelectorAll('.input-box > input, .input-box > textarea, form > button');

  formElements.forEach((el) => {
    el.classList.add('reveal');
  });

  // Activar animaciones cuando entren en vista
  const formObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  // Aplicar el observer a los elementos del formulario
  formElements.forEach(el => formObserver.observe(el));
});