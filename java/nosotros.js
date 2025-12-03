//hamburguesa//
// Obtener elementos
const hamburger = document.getElementById('hamburger');
const navList = document.getElementById('nav-list');

// Agregar evento para abrir/cerrar el menú
hamburger.addEventListener('click', () => {
    navList.classList.toggle('active'); // Agrega o elimina la clase 'active'
});

//-----------------------------------------nosotros---------------------------------------------

document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Selecciona todas las tarjetas que quieres animar
    const cards = document.querySelectorAll('.card');

    // 2. Configura las opciones del IntersectionObserver
    const options = {
      root: null, // Observa en relación al viewport
      rootMargin: '0px',
      threshold: 0.1 // Se activa cuando al menos el 10% de la tarjeta es visible
    };

    // 3. Crea la función que se ejecutará cuando una tarjeta entre en pantalla
    const callback = (entries, observer) => {
      entries.forEach(entry => {
        // Si la tarjeta está intersectando (visible)
        if (entry.isIntersecting) {
          // Agrega la clase 'visible' para activar la animación CSS
          entry.target.classList.add('visible');
          
          // (Opcional) Deja de observar esta tarjeta una vez que ya apareció
          observer.unobserve(entry.target);
        }
      });
    };

    // 4. Crea el observador
    const observer = new IntersectionObserver(callback, options);

    // 5. Pone a observar a cada una de las tarjetas
    cards.forEach(card => {
      observer.observe(card);
    });

  });

  //   flip//
      document.addEventListener('DOMContentLoaded', function () {
        const cards = document.querySelectorAll('.flip');

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('appear');
                    observer.unobserve(entry.target);  // Deja de observar una vez que aparece
                }
            });
        }, {
            threshold: 0.5 // Cuando el 50% de la tarjeta esté visible
        });

        cards.forEach(card => {
            observer.observe(card);  // Comienza a observar cada tarjeta
        });
    });

