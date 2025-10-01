<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ReponseEtudiant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use App\Models\Tentative;

class TentativeController extends Controller
{
    public function index()
    {
        try {
            $etudiantId = auth()->user()->id;
            $tentatives = Tentative::with('exercice')
                ->where('etudiant_matricule', $etudiantId)
                ->orderBy('created_at', 'desc')
                ->get()
                ->groupBy('exercice_id')
                ->map(function ($group) {
                    $latest = $group->first(); // Get the latest attempt
                    return [
                        'id' => $latest->id,
                        'exercice_id' => $latest->exercice_id,
                        'exercice_titre' => $latest->exercice->titre ?? 'Exercice inconnu',
                        'score' => min($latest->score ?? 0, 100),
                        'average_score' => min($group->avg('score') ?? 0, 100),
                        'questions_count' => $latest->questions_count,
                        'created_at' => $latest->created_at,
                        'attempt_count' => $group->count()
                    ];
                })->values();

            return response()->json($tentatives);
        } catch (\Exception $e) {
            Log::error('Error fetching tentatives: ' . $e->getMessage());
            return response()->json([], 200);
        }
    }

    public function show($id)
    {
        try {
            $tentative = Tentative::with(['exercice', 'reponseEtudiants.question'])
                ->where('id', $id)
                ->where('etudiant_matricule', auth()->user()->id)
                ->firstOrFail();
            
            $tentative->score = min($tentative->score, 100);
            
            return response()->json($tentative);
        } catch (\Exception $e) {
            Log::error('Error fetching tentative: ' . $e->getMessage());
            return response()->json(['error' => 'Attempt not found'], 404);
        }
    }
      
    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'exercice_id' => 'required|exists:exercices,id',
                'score' => 'required|numeric|min:0',
                'questions_count' => 'required|integer|min:1',
                'reponses' => 'sometimes|array',
                'reponses.*.enonce' => 'required_with:reponses|string',
                'reponses.*.estcorrecte' => 'required_with:reponses|boolean',
                'reponses.*.duree' => 'required_with:reponses|integer',
                'reponses.*.score' => 'required_with:reponses|numeric|min:0|max:100',
                'reponses.*.order' => 'required_with:reponses|integer',
                'reponses.*.question_id' => 'required_with:reponses|exists:questions,id'
            ]);

            $score = min($validated['score'], 100);

            $tentative = Tentative::create([
                'etudiant_matricule' => auth()->user()->id,
                'exercice_id' => $validated['exercice_id'],
                'score' => $score,
                'questions_count' => $validated['questions_count'],
                'date' => now()->toDateString(),
                'time' => now()->toTimeString()
            ]);

            if (!empty($validated['reponses'])) {
                foreach ($validated['reponses'] as $index => $reponse) {
                    try {
                        $reponseScore = min($reponse['score'], 100);
                        ReponseEtudiant::create([
                            'tentative_id' => $tentative->id,
                            'question_id' => $reponse['question_id'],
                            'enonce' => $reponse['enonce'],
                            'estcorrecte' => $reponse['estcorrecte'],
                            'duree' => $reponse['duree'],
                            'score' => $reponseScore,
                            'order' => $reponse['order']
                        ]);
                    } catch (\Exception $e) {
                        Log::error("Erreur lors de l'enregistrement de la réponse $index: " . $e->getMessage(), [
                            'reponse' => $reponse,
                            'tentative_id' => $tentative->id
                        ]);
                    }
                }
            }

            return response()->json($tentative, 201);
        } catch (\Exception $e) {
            Log::error('Erreur lors de l\'enregistrement de la tentative: ' . $e->getMessage(), [
                'request' => $request->all()
            ]);
            return response()->json([
                'error' => 'Échec de l\'enregistrement de la tentative',
                'details' => $e->getMessage()
            ], 500);
        }
    }

    public function byExercice($exerciceId)
    {
        try {
            $etudiantId = auth()->user()->id;
            $tentatives = Tentative::with('exercice')
                ->where('etudiant_matricule', $etudiantId)
                ->where('exercice_id', $exerciceId)
                ->orderBy('created_at', 'desc')
                ->get()
                ->map(function ($tentative) {
                    $tentative->score = min($tentative->score, 100);
                    return $tentative;
                });

            $stats = [
                'total_attempts' => $tentatives->count(),
                'best_score' => min($tentatives->max('score') ?? 0, 100),
                'average_score' => min($tentatives->avg('score') ?? 0, 100)
            ];

            return response()->json([
                'tentatives' => $tentatives,
                'stats' => $stats
            ]);
        } catch (\Exception $e) {
            Log::error('Error fetching exercise attempts: ' . $e->getMessage());
            return response()->json([
                'tentatives' => [],
                'stats' => null
            ], 200);
        }
    }

    public function byModule($moduleId)
    {
        try {
            $etudiantId = auth()->user()->id;
            $tentatives = Tentative::with('exercice')
                ->where('etudiant_matricule', $etudiantId)
                ->whereHas('exercice.questions.competence', function ($query) use ($moduleId) {
                    $query->where('module_id', $moduleId);
                })
                ->orderBy('created_at', 'desc')
                ->get()
                ->groupBy('exercice_id')
                ->map(function ($group) {
                    $latest = $group->first();
                    return [
                        'id' => $latest->id,
                        'exercice_id' => $latest->exercice_id,
                        'exercice_titre' => $latest->exercice->titre ?? 'Exercice inconnu',
                        'score' => min($latest->score ?? 0, 100),
                        'average_score' => min($group->avg('score') ?? 0, 100),
                        'questions_count' => $latest->questions_count,
                        'created_at' => $latest->created_at,
                        'attempt_count' => $group->count()
                    ];
                })->values();

            return response()->json($tentatives);
        } catch (\Exception $e) {
            Log::error('Error fetching module attempts: ' . $e->getMessage());
            return response()->json([], 200);
        }
    }

    public function byCompetence($competenceId)
    {
        try {
            $etudiantId = auth()->user()->id;
            $tentatives = Tentative::with('exercice')
                ->where('etudiant_matricule', $etudiantId)
                ->whereHas('exercice.questions', function ($query) use ($competenceId) {
                    $query->where('competence_id', $competenceId);
                })
                ->orderBy('created_at', 'desc')
                ->get()
                ->groupBy('exercice_id')
                ->map(function ($group) {
                    $latest = $group->first();
                    return [
                        'id' => $latest->id,
                        'exercice_id' => $latest->exercice_id,
                        'exercice_titre' => $latest->exercice->titre ?? 'Exercice inconnu',
                        'score' => min($latest->score ?? 0, 100),
                        'average_score' => min($group->avg('score') ?? 0, 100),
                        'questions_count' => $latest->questions_count,
                        'created_at' => $latest->created_at,
                        'attempt_count' => $group->count()
                    ];
                })->values();

            return response()->json($tentatives);
        } catch (\Exception $e) {
            Log::error('Error fetching competence attempts: ' . $e->getMessage());
            return response()->json([], 200);
        }
    }
}