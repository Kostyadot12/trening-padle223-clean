<?php
// Заглушка для отправки формы (понадобится, когда решите подключить бэкенд на PHP)
header('Content-Type: application/json');
echo json_encode(['status' => 'success', 'message' => 'Заявка принята (тестовый режим)']);
