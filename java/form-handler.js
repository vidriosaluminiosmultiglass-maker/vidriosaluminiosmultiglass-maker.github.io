document.addEventListener('DOMContentLoaded', () => {

    // --- SELECCIÓN DE ELEMENTOS ---
    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn'); // Botón de Email
    const whatsappBtn = document.getElementById('whatsapp-btn'); // NUEVO: Botón de WhatsApp
    const btnText = document.getElementById('btn-text');

    // ▼▼▼ LÍNEAS DE PRUEBA ▼▼▼
    console.log("Revisando elementos...");
    console.log("Formulario:", form);
    console.log("Botón Submit:", submitBtn);
    console.log("Botón WhatsApp:", whatsappBtn);
    // ▲▲▲ LÍNEAS DE PRUEBA ▲▲▲

    // Campos del formulario
    const nameField = document.getElementById('nombre');
    const emailField = document.getElementById('email');
    const subjectField = document.getElementById('asunto');
    const messageField = document.getElementById('mensaje');

    // Elementos del Popup de Estado (Punto 3)
    const statusOverlay = document.getElementById('status-overlay');
    const statusBox = statusOverlay.querySelector('.status-box');
    const statusTitle = document.getElementById('status-title');
    const statusMessage = document.getElementById('status-message');
    const closeStatusBtn = document.getElementById('close-status');

    // --- PUNTO 1: VALIDACIÓN ---

    function showError(field, message) {
        const inputBox = field.parentElement;
        inputBox.classList.add('error');
        const errorSpan = document.getElementById(`error-${field.id}`);
        errorSpan.textContent = message;
        errorSpan.classList.add('visible');
    }

    function clearErrors() {
        document.querySelectorAll('.input-box.error').forEach(box => box.classList.remove('error'));
        document.querySelectorAll('.form-error.visible').forEach(span => {
            span.classList.remove('visible');
            span.textContent = '';
        });
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    // --- FUNCIÓN DE VALIDACIÓN (MODIFICADA) ---
    // Acepta 'email' o 'whatsapp' como método
    function validateForm(method = 'email') {
        clearErrors();
        let isValid = true;

        if (nameField.value.trim() === '') {
            showError(nameField, 'Por favor, ingresa tu nombre.');
            isValid = false;
        }

        // Solo valida el email si el método es 'email'
        if (method === 'email') {
            if (!validateEmail(emailField.value)) {
                showError(emailField, 'Por favor, ingresa un correo válido.');
                isValid = false;
            }
        }

        if (subjectField.value.trim() === '') {
            showError(subjectField, 'Por favor, ingresa un asunto.');
            isValid = false;
        }

        if (messageField.value.trim() === '') {
            showError(messageField, 'Por favor, escribe un mensaje.');
            isValid = false;
        }

        return isValid;
    }

    // --- LÓGICA PARA ENVIAR EMAIL (Botón Submit) ---
    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevenimos el envío tradicional

        // 1. Validar para 'email'
        if (!validateForm('email')) {
            return; // Detiene si hay errores
        }

        // 2. Mostrar animación de carga
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        whatsappBtn.disabled = true; // Deshabilita también el otro botón

        const formData = new FormData(form);

        // Enviar con Fetch (AJAX) a PHP
        fetch('enviar.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            // 3. Mostrar respuesta
            if (data.status === 'exito') {
                showStatusPopup(true, '¡Enviado!', data.message);
                form.reset();
            } else {
                showStatusPopup(false, 'Error', data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showStatusPopup(false, 'Error de Conexión', 'Hubo un problema al conectar con el servidor.');
        })
        .finally(() => {
            // Ocultar animación de carga
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            whatsappBtn.disabled = false; // Vuelve a habilitar el otro botón
        });
    });

// --- NUEVO: LÓGICA PARA ENVIAR WHATSAPP (Botón Click) ---
    whatsappBtn.addEventListener('click', () => {
 
        // ▼▼▼ LÍNEA DE PRUEBA 1 ▼▼▼
        console.log("Botón de WhatsApp presionado.");
        // ▲▲▲ LÍNEA DE PRUEBA 1 ▲▲▲

        // 1. Validar para 'whatsapp' (no requiere email)
        if (validateForm('whatsapp')) {

            // ▼▼▼ LÍNEA DE PRUEBA 2 ▼▼▼
            console.log("Validación de WhatsApp exitosa. Abriendo enlace...");
            // ▲▲▲ LÍNEA DE PRUEBA 2 ▲▲▲

            // 2. Obtener datos
            const nombre = nameField.value.trim();
            const asunto = subjectField.value.trim();
            const mensaje = messageField.value.trim();

            // 3. Formatear mensaje (usamos *negrita* de WhatsApp)
            // ▼▼▼ AQUÍ CAMBIAS EL MENSAJE ▼▼▼
            let waMessage = `¡Hola! Te contacto desde la página web. \n\n`;
            // ▲▲▲ AQUÍ CAMBIAS EL MENSAJE ▲▲▲

            waMessage += `*Nombre:* ${nombre}\n`;
            waMessage += `*Asunto:* ${asunto}\n`;
            waMessage += `*Mensaje:*\n${mensaje}`;

            // 4. Codificar para URL
            const encodedMessage = encodeURIComponent(waMessage);
            
            // 5. Crear y abrir enlace (Usa tu número con código de país, sin el '+')
            // ▼▼▼ AQUÍ CAMBIAS EL NÚMERO ▼▼▼
            const tuNumero = '51932094598'; // <-- Reemplaza este número
            // ▲▲▲ AQUÍ CAMBIAS EL NÚMERO ▲▲▲

            const waLink = `https://wa.me/${tuNumero}?text=${encodedMessage}`;
            
            // Abre en una nueva pestaña
            window.open(waLink, '_blank');
        }
    });

    // --- Función para mostrar el Popup (sin cambios) ---
    function showStatusPopup(isSuccess, title, message) {
        statusTitle.textContent = title;
        statusMessage.textContent = message;

        statusBox.className = 'status-box'; // Resetea clases
        if (isSuccess) {
            statusBox.classList.add('success');
        } else {
            statusBox.classList.add('error');
        }
        
        statusOverlay.classList.add('visible');
    }

    closeStatusBtn.addEventListener('click', () => {
        statusOverlay.classList.remove('visible');
    });

    statusOverlay.addEventListener('click', (e) => {
        if (e.target === statusOverlay) {
            statusOverlay.classList.remove('visible');
        }
    });

});