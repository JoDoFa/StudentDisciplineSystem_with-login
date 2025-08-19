<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

$conn = new mysqli("localhost", "root", "", "your_database_name");

if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "DB connection failed"]);
    exit();
}

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["success" => false, "message" => "Invalid input"]);
    exit();
}

$name = $conn->real_escape_string($data['name']);
$email = $conn->real_escape_string($data['email']);
$level = $conn->real_escape_string($data['level']);
$student_id = $conn->real_escape_string($data['student_id']);
$department = $conn->real_escape_string($data['department']);
$year = $conn->real_escape_string($data['year']);
$grade = $conn->real_escape_string($data['grade']);
$section = $conn->real_escape_string($data['section']);
$strand = $conn->real_escape_string($data['strand']);

$sql = "INSERT INTO students (name, email, level, student_id, department, year, grade, section, strand)
        VALUES ('$name', '$email', '$level', '$student_id', '$department', '$year', '$grade', '$section', '$strand')";

if ($conn->query($sql) === TRUE) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "message" => $conn->error]);
}

$conn->close();
?>
