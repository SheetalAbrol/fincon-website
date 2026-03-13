<?php

$conn = new mysqli("localhost","root","","fincon");

if($conn->connect_error){
die("Connection failed: ".$conn->connect_error);
}

$name = $_POST['name'];
$phone = $_POST['phone'];
$email = $_POST['email'];
$message = $_POST['message'];

$sql = "INSERT INTO call_requests (name,phone,email,message)
VALUES ('$name','$phone','$email','$message')";

$conn->query($sql);

$conn->close();

?>