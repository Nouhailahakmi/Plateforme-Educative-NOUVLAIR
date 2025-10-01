<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Exercice;

class ExerciceController extends Controller
{
    public function show($id)
    {
        $exercice = Exercice::with(['questions.reponseQuestions'])
            ->where('id', $id)
            ->firstOrFail();

        return response()->json([
            'id' => $exercice->id,
            'titre' => $exercice->titre,
            'type' => $exercice->type,
            'questions' => $exercice->questions->map(function ($question) {
                return [
                    'id' => $question->id,
                    'title' => $question->enonce,
                    'description' => $question->description,
                    'type' => $question->type,
                    'items' => $question->reponseQuestions->map(function ($reponse) {
                        return [
                            'id' => $reponse->id,
                            'text' => $reponse->contenu,
                            'description' => $reponse->description,
                            'estcorrect' => (bool)$reponse->estcorrect,
                            'order' => $reponse->order
                        ];
                    })->toArray(),
                    'correctOrder' => $question->reponseQuestions
                        ->where('estcorrect', true)
                        ->pluck('id')
                        ->toArray(),
                    'explanation' => $question->feedback
                ];
            })->toArray()
        ]);
    }
}