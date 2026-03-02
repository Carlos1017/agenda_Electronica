<?php

use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\EventController;
use App\Http\Controllers\Api\NotificationController;

// Rutas públicas
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',    [AuthController::class, 'login']);

// Rutas protegidas
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me',      [AuthController::class, 'me']);

    // Contactos
    Route::apiResource('contacts', ContactController::class);

    // Eventos
    Route::apiResource('events', EventController::class);

    // Notificaciones
    Route::get('/notifications',           [NotificationController::class, 'index']);
    Route::put('/notifications/{id}/read', [NotificationController::class, 'markAsRead']);
    Route::delete('/notifications/{id}',   [NotificationController::class, 'destroy']);

    // Test de recordatorios
    Route::post('/reminders/send', function() {
    Artisan::call('reminders:send');
    return response()->json(['message' => 'Recordatorios enviados correctamente.']);
    }); 

});
