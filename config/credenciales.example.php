<?php
/**
 * Credenciales del sitio juanrenedo.com.
 * PLANTILLA: copia este archivo como config/credenciales.php y rellena los valores.
 * Lo usan: <sitio>/assets/php/smtp-config.php, order-form.php,
 * popup-form.php y pages/enviar.php.
 */
return [
    // SMTP Gmail (landings originales: agenda-llena, disney, evolution, globalizate, gym, haz-tu-evento, status-top)
    'smtp_gmail_1' => [
        'host' => 'smtp.gmail.com',
        'username' => 'usuario@dominio.com',
        'password' => '',
    ],
    // SMTP Gmail (landings -nuevo, educacion, idiomas, restaurantes)
    'smtp_gmail_2' => [
        'host' => 'smtp.gmail.com',
        'username' => 'usuario@dominio.com',
        'password' => '',
    ],
    // API de Mailchimp (formularios de pedido y popup)
    'mailchimp' => [
        'api_key' => '',
    ],
    // SMTP Hostinger (formulario de contacto, pages/enviar.php)
    'smtp_hostinger' => [
        'host' => 'smtp.hostinger.com',
        'username' => 'usuario@dominio.com',
        'password' => '',
    ],
];
