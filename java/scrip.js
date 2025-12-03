let slider = document.querySelector('.slider .list');
let items = document.querySelectorAll('.slider .list .item');
let next = document.getElementById('next');
let prev = document.getElementById('prev');
let dots = document.querySelectorAll('.slider .dots li');

let lengthItems = items.length - 1;
let active = 0;

// Mover al siguiente slide
next.onclick = function() {
    active = active + 1 <= lengthItems ? active + 1 : 0;
    reloadSlider();
}

// Mover al slide anterior
prev.onclick = function() {
    active = active - 1 >= 0 ? active - 1 : lengthItems;
    reloadSlider();
}

// Configuración del intervalo para que pase el slider automáticamente cada 3 segundos
let refreshInterval = setInterval(() => { next.click(); }, 3000);

function reloadSlider() {
    slider.style.left = -items[active].offsetLeft + 'px';  // Actualiza la posición del slider

    // Cambiar los puntos activos
    let last_active_dot = document.querySelector('.slider .dots li.active');
    last_active_dot.classList.remove('active');
    dots[active].classList.add('active');

    // Reiniciar el intervalo después de cada cambio
    clearInterval(refreshInterval);
    refreshInterval = setInterval(() => { next.click(); }, 3000);
}

// Hacer que el clic en los dots cambie de slide
dots.forEach((li, key) => {
    li.addEventListener('click', () => {
        active = key;
        reloadSlider();
    });
});

//hamburguesa//
// Obtener elementos
const hamburger = document.getElementById('hamburger');
const navList = document.getElementById('nav-list');

// Agregar evento para abrir/cerrar el menú
hamburger.addEventListener('click', () => {
    navList.classList.toggle('active'); // Agrega o elimina la clase 'active'
});
//         debajo del slider  //
 document.addEventListener('DOMContentLoaded', function () {
        const containers = document.querySelectorAll('.container');

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('appear');
                    observer.unobserve(entry.target);  // Deja de observar una vez que aparece
                }
            });
        }, {
            threshold: 0.5 // Cuando el 50% del contenedor sea visible
        });

        containers.forEach(container => {
            observer.observe(container);  // Comienza a observar cada contenedor
        });
    });
//        flip //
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


//                      seccion de targetas   //
document.addEventListener('DOMContentLoaded', function () {
  // Seleccionar todas las tarjetas con la clase "servicio"
  const tarjetas = document.querySelectorAll('.servicio');

  // Configuración del IntersectionObserver (esto estaba correcto)
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      // Cuando la tarjeta entra en la vista
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view'); // Añade la clase que activa la animación CSS
        observer.unobserve(entry.target); // Deja de observar una vez que se activó
      }
    });
  }, { threshold: 0.3 }); // Se activa cuando el 30% del elemento esté visible

  // Aplicar el observer a cada tarjeta
  tarjetas.forEach(tarjeta => observer.observe(tarjeta));

  // EL BUCLE setTimeout QUE ESTABA AQUÍ FUE ELIMINADO
  // Era redundante porque el IntersectionObserver ya maneja
  // la aparición de las tarjetas a medida que se ven.
});
