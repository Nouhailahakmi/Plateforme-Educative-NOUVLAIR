<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Competence;
use App\Models\Exercice;
use Illuminate\Http\Request;

class CompetenceController extends Controller
{

    public function index()
    {
        try {
            $competences = Competence::with('module')->get()->map(function ($competence) {
                return [
                    'id' => $competence->id,
                    'nom' => $competence->nom,
                    'module_id' => $competence->module_id
                ];
            });
            return response()->json($competences);
        } catch (\Exception $e) {
            \Log::error('Error fetching competences: ' . $e->getMessage());
            return response()->json(['error' => 'Failed to fetch competences'], 500);
        }
    }
    
    public function exercices($competenceId)
    {
        $competence = Competence::with('questions')->findOrFail($competenceId);

        $exerciceIds = $competence->questions->pluck('exercice_id')->unique()->toArray();
        $exercices = Exercice::whereIn('id', $exerciceIds)
            ->withCount('questions')
            ->get()
            ->map(function ($exercice) {
                return [
                    'id' => $exercice->id,
                    'titre' => $exercice->titre,
                    'type' => $exercice->type,
                    'questions_count' => $exercice->questions_count 
                ];
            })->toArray();

        return response()->json($exercices);
    }
      public function show($id)
    {
        $competence = Competence::with(['module', 'questions.reponseQuestions'])->findOrFail($id);
        return response()->json($competence);
    }
}