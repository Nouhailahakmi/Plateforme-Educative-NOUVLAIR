<?php

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'], // Appliquer CORS sur l'API
    'allowed_methods' => ['*'], // Autoriser toutes les méthodes (GET, POST, etc.)
    'allowed_origins' => ['http://localhost:3000'], // Autoriser React en local
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'], // Autoriser tous les headers
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => true, // Permettre l'authentification avec cookies/tokens
    'headers' => ['Content-Type', 'X-CSRF-TOKEN', 'Authorization'],

];
