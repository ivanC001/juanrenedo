<?php
// Reporte de errores para debug (puedes borrarlo cuando todo funcione)
ini_set('display_errors', 1);
error_reporting(E_ALL);

// 1. Cargar la librería (Asegúrate que la carpeta phpmailer esté en la misma carpeta que este archivo)
require './phpmailer/Exception.php';
require './phpmailer/PHPMailer.php';
require './phpmailer/SMTP.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// 2. Capturar los datos del HTML (Sincronizado con tus 'name="xxx"')
$nombre     = $_POST['nombre']     ?? 'Sin nombre';
$correo     = $_POST['correo']     ?? 'Sin correo';
$telefono   = $_POST['telefono']   ?? 'No proporcionado';
$asunto     = $_POST['asunto']     ?? 'Consulta general';
$referencia = $_POST['referencia'] ?? 'No especificado';
$mensaje    = $_POST['mensaje']    ?? 'Sin mensaje';

$credenciales = require __DIR__ . '/../config/credenciales.php';

$mail = new PHPMailer(true);

try {
    // 3. Configuración del Servidor SMTP (Tus datos de Hostinger)
    $mail->isSMTP();
    $mail->Host       = $credenciales['smtp_hostinger']['host'];
    $mail->SMTPAuth   = true;
    $mail->Username   = $credenciales['smtp_hostinger']['username']; 
    $mail->Password   = $credenciales['smtp_hostinger']['password']; 
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS; 
    $mail->Port       = 465;

    // 4. DESTINATARIOS MÚLTIPLES
    $mail->setFrom('contacto@juanrenedo.com', 'Web Juan Renedo');
    
    // Aquí agregas todas las direcciones que quieras:
    $mail->addAddress('speakersmentor@gmail.com'); 
    $mail->addAddress('developer.josephutrera@gmail.com'); // Tu otro correo

    // Dirección de respuesta (Para que cuando des "Responder" le llegue al cliente)
    if (filter_var($correo, FILTER_VALIDATE_EMAIL)) {
        $mail->addReplyTo($correo, $nombre);
    }

    // 5. CONTENIDO DEL CORREO (Estructurado)
    $mail->isHTML(true);
    $mail->Subject = "Nueva Consulta Web: $asunto"; 
    
    // Aquí armamos el cuerpo del mensaje con todos los campos
    $mail->Body = "
        <div style='font-family: Arial, sans-serif; border: 1px solid #ccc; padding: 20px;'>
            <h2 style='color: #a68b5c;'>Nueva Consulta desde juanrenedo.com</h2>
            <p><b>Nombre:</b> $nombre</p>
            <p><b>Email:</b> $correo</p>
            <p><b>Teléfono:</b> $telefono</p>
            <p><b>Asunto:</b> $asunto</p>
            <p><b>Referencia:</b> $referencia</p>
            <hr>
            <p><b>Mensaje:</b><br>" . nl2br($mensaje) . "</p>
        </div>
    ";

    // 6. EJECUCIÓN
    $mail->send();
    echo "¡Mensaje enviado con éxito a ambos correos!";

} catch (Exception $e) {
    http_response_code(500);
    echo "Error al enviar el mensaje: {$mail->ErrorInfo}";
}