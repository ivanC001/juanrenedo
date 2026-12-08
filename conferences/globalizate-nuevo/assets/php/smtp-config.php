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
$PHPMailer->Host = $credenciales['smtp_gmail_2']['host']; //SMTP Host
$PHPMailer->Port = '587'; //SMTP port goes here
$PHPMailer->SMTPSecure = 'tls'; //Encryption Type (ssl or tls)
$PHPMailer->Username = $credenciales['smtp_gmail_2']['username']; //Add your email
$PHPMailer->Password = $credenciales['smtp_gmail_2']['password']; // Your email account password
$PHPMailer->From = $PHPMailer->Username;
$PHPMailer->Name = "Company"; //Company Name//
$PHPMailer->SMTPDebug = false;
// End of SMTP Settings

//Change Your Email
$sendemail = 'support@cffunnelstemplates.com'; 
$popupformsubject = "Online Training Courses  - Registration Form Submission"; //Change Registration/Popup form Subject
$subject = "Online Training Courses - Order Form Submission"; //Change Order Form Subject