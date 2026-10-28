<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *'); // برای React روی پورت دیگر (مثلاً localhost:5173)
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

try {
    $db = new mysqli('localhost', 'root', '', 'react-train');
    $db->set_charset('utf8mb4');

    // کلمه‌ی کلیدی از ?q=
    $q = isset($_GET['q']) ? trim($_GET['q']) : '';

    if ($q !== '') {
        // escape کردن % و _ تا جزو کلمه‌ی جستجو حساب شوند، نه wildcard
        $like = '%' . addcslashes($q, '%_\\') . '%';

        // COLLATE: جدول utf8_bin است و LIKE به‌صورت پیش‌فرض حساس به حروف کوچک/بزرگ می‌شود
        $sql = "SELECT id, title, courseCount, image, category, description, price
                FROM course
                WHERE title       COLLATE utf8_general_ci LIKE ?
                   OR category    COLLATE utf8_general_ci LIKE ?
                   OR description COLLATE utf8_general_ci LIKE ?
                ORDER BY id ASC";
        $stmt = $db->prepare($sql);
        $stmt->bind_param('sss', $like, $like, $like);
    } else {
        $stmt = $db->prepare(
            "SELECT id, title, courseCount, image, category, description, price
             FROM course ORDER BY id ASC"
        );
    }

    $stmt->execute();
    $result = $stmt->get_result();

    $courses = [];
    while ($row = $result->fetch_assoc()) {
        $row['id']          = (int) $row['id'];
        $row['courseCount'] = (int) $row['courseCount'];
        $row['price']       = (int) $row['price'];
        $courses[] = $row;
    }

    echo json_encode([
        'success' => true,
        'count'   => count($courses),
        'data'    => $courses,
    ], JSON_UNESCAPED_UNICODE);

} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'خطا در دریافت اطلاعات',
    ], JSON_UNESCAPED_UNICODE);
}