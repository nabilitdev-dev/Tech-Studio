<?php
// Ausfüllen und nur auf dem Webhosting als public_html/api/config.php speichern.
// Nicht in public/ ablegen und nicht committen: Der Schlüssel wäre sonst öffentlich.
return [
    // https://resend.com/api-keys, Berechtigung "Sending access" genügt.
    'resend_api_key' => '',
    // Postfach für Anfragen. Ohne eigene Domain bei Resend die Adresse des Resend-Kontos.
    'contact_to' => '',
    // Absender mit bei Resend bestätigter Domain, z. B. 'Amin Studio <anfrage@example.org>'.
    // Leer: onboarding@resend.dev
    'contact_from' => '',
];
