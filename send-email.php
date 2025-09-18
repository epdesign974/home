<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = htmlspecialchars(trim($_POST['name']));
    $email = htmlspecialchars(trim($_POST['email']));
    $tel = htmlspecialchars(trim($_POST['tel']));
    $message = htmlspecialchars(trim($_POST['message']));

    $to = 'eric@design-ep.com'; // Nouvelle adresse e-mail
    $subject = 'Nouveau message de contact';
    $body = "Nom: $name\nEmail: $email\nTéléphone: $tel\nMessage: $message";
    $headers = "From: $email\r\n"; // Envoie l'e-mail avec l'adresse de l'expéditeur

    // Envoie l'e-mail
    if (mail($to, $subject, $body, $headers)) {
        echo "Message envoyé avec succès.";
    } else {
        echo "Erreur d'envoi du message.";
    }
} else {
    // Redirige vers le formulaire si la requête n'est pas de type POST
    header('Location: contact.html'); // Remplacez par l'URL de votre page de contact
    exit();
}
?>
