<?php
// ▼▼▼ CAMBIO 1: Ocultar warnings de PHP (como el de 'mail()') ▼▼▼
error_reporting(0);

// Especificamos que la respuesta será en formato JSON
header('Content-Type: application/json');

// Verificamos que los datos vengan por POST
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // Obtenemos los datos (y los limpiamos un poco por seguridad)
    $nombre = htmlspecialchars(trim($_POST['nombre']));
    $email = filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL);
    $asunto = htmlspecialchars(trim($_POST['asunto']));
    $mensaje = htmlspecialchars(trim($_POST['mensaje']));

    // --- Validación en el servidor (¡Doble chequeo!) ---
    if (empty($nombre) || !filter_var($email, FILTER_VALIDATE_EMAIL) || empty($asunto) || empty($mensaje)) {
        
        // --- 3. RESPUESTA DE ERROR (si fallan los datos) ---
        echo json_encode([
            'status' => 'error',
            'message' => 'Error: Datos inválidos o incompletos.'
        ]);
        exit; // Detenemos el script
    }

    // --- Configuración del correo (ESTO AHORA ES SOLO SIMULADO) ---
    $to = "vipertaylor00@gmail.com";
    $subject = "Contacto: $asunto (de $nombre)";
    $message_body = "De: $nombre <$email>\n";
    $message_body .= "Asunto: $asunto\n\n";
    $message_body .= "Mensaje:\n$mensaje\n";
    $headers = "From: $email\r\n";
    $headers .= "Reply-To: $email\r\n";

    // --- Enviar el correo ---
    // ▼▼▼ CAMBIO 2: Desactivamos la función mail() comentándola ▼▼▼
    // if (mail($to, $subject, $message_body, $headers)) {
    // --- FIN CAMBIO 2 ---

        // ▼▼▼ CAMBIO 3: Forzamos la respuesta de éxito ▼▼▼
        echo json_encode([
            'status' => 'exito',
            'message' => '¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.'
        ]);
        
    // } else {
    //     // --- 3. RESPUESTA DE ERROR (si falló la función mail()) ---
    //     echo json_encode([
    //         'status' => 'error',
    //         'message' => 'Error: El servidor no pudo enviar el mensaje. Inténtalo más tarde.'
    //     ]);
    // }

} else {
    // Si alguien intenta acceder a enviar.php directamente
    echo json_encode([
        'status' => 'error',
        'message' => 'Acceso denegado.'
    ]);
}
?>