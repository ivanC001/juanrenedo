<?php

    $fname = $_POST['f_name'];
    $phone = $_POST['phone'];
    $email = $_POST['email'];
    $ccod = $_POST['countryCode'];
    $msj = '';


    if(!empty($email) && !filter_var($email, FILTER_VALIDATE_EMAIL) === false){
        // MailChimp API credentials
        $apiKey = (require __DIR__ . '/../../../../config/credenciales.php')['mailchimp']['api_key'];
        $listID = '30631834bd';

        // MailChimp API URL
        $memberID = md5(strtolower($email));
        $dataCenter = substr($apiKey,strpos($apiKey,'-')+1);
        $url = 'https://' . $dataCenter . '.api.mailchimp.com/3.0/lists/' . $listID . '/members/' . $memberID;

        // member information
        $json = json_encode([
            'email_address' => $email,
            'status_if_new' => 'subscribed',
            'status'        => 'subscribed',
            'tags'          => ['educacion'],
            'merge_fields'  => [
                'FNAME'     => $fname,
                'PHONE'     => $phone,
                'CCOD'      => $ccod
            ]
        ]);

        // send a HTTP POST request with curl
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_USERPWD, 'user:' . $apiKey);
        curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_TIMEOUT, 10);
        curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
        curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $json);
        $result = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $response = json_decode($result);

        // store the status message based on response code
        if ($httpCode == 200) {
            $success = true;
            $msj = 'Se ha registrado correctamente!';
        } else {
            $success = false;
            $msj = 'Ocurrió un problema en el registro: ' . $response->title;
        }
    }else{
        $success = false;
        $msj= 'Ingrese un correo válido';
    }
    $json_data = ['success' => $success, 'msj' => $msj];
    echo json_encode($json_data);

?>