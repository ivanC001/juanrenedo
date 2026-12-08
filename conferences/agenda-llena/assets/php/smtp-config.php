<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

require(__DIR__."/PHPMailer.php");
require(__DIR__."/Exception.php");

$PHPMailer = new PHPMailer();
$credenciales = require __DIR__ . '/../../../../config/credenciales.php';

/**********************************************
 * SMTP Settings
 *********************************************/
$PHPMailer->SMTPAuth = true;
$PHPMailer->Mailer = 'smtp'; // use from these (smpt, mail)
$PHPMailer->Host = $credenciales['smtp_gmail_1']['host']; //SMTP Host
$PHPMailer->Port = '587'; //SMTP port goes here
$PHPMailer->SMTPSecure = 'tls'; //Encryption Type (ssl or tls)
$PHPMailer->Username = $credenciales['smtp_gmail_1']['username']; //Add your email
$PHPMailer->Password = $credenciales['smtp_gmail_1']['password']; // Your email account password
$PHPMailer->From = $PHPMailer->Username;
$PHPMailer->Name = "Mi compania"; //Company Name//
$PHPMailer->SMTPDebug = false;
// End of SMTP Settings

//change where to mail sent
$sendemail = 'germangere@gmail.com'; //Change Email
$subject = "Prueba de correo electronico"; //Change Subject
$popupformsubject = "Business Coaching Consulting - Popup Form Submission"; //Change Popup form Subject