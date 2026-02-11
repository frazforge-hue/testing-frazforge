<?php
// submit-form.php

// Set your email
$to = "frazforge@gmail.com"; // your email address
$subject = "New Contact Form Submission";

// Get POST data
$name = htmlspecialchars($_POST['name']);
$email = htmlspecialchars($_POST['email']);
$subjectForm = htmlspecialchars($_POST['subject']);
$message = htmlspecialchars($_POST['message']);

// Validate fields (basic)
if(empty($name) || empty($email) || empty($message)) {
    echo "Please fill in all required fields.";
    exit;
}

// Email content
$body = "Name: $name\n";
$body .= "Email: $email\n";
$body .= "Subject: $subjectForm\n";
$body .= "Message:\n$message\n";

// Email headers
$headers = "From: $email\r\n";
$headers .= "Reply-To: $email\r\n";

// Send email
if(mail($to, $subject, $body, $headers)) {
    echo "Thank you! Your message has been sent.";
} else {
    echo "Oops! Something went wrong. Please try again later.";
}
?>
