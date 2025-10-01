<?php

use App\Http\Controllers\Api\ProgressionController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\TentativeController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\FiliereController;
use App\Http\Controllers\Api\CompetenceController;
use App\Http\Controllers\Api\ExerciceController;
use App\Http\Controllers\Api\ModuleController;

Route::apiResource('filieres', FiliereController::class);
Route::get('competences/{competenceId}/exercices', [CompetenceController::class, 'exercices']);
Route::apiResource('exercices', ExerciceController::class);
Route::apiResource('competences', CompetenceController::class)->only(['show', 'index']);
Route::get('/modules', [ModuleController::class, 'index']);

Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/tentatives', [TentativeController::class, 'index']);
    Route::get('/tentatives/{id}', [TentativeController::class, 'show']);
    Route::post('/tentatives', [TentativeController::class, 'store']);
    Route::get('/tentatives/exercice/{exerciceId}', [TentativeController::class, 'byExercice']);
    Route::get('/tentatives/module/{id}', [TentativeController::class, 'byModule']);
    Route::get('/tentatives/competence/{id}', [TentativeController::class, 'byCompetence']);
});