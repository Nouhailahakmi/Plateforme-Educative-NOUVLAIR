<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Competence;

class CompetenceSeeder extends Seeder
{
    public function run()
    {
        // Compétences pour le Module 1 (Adopter l'approche agile)
        Competence::create([
            'id' => 1,
            'nom' => 'Analyser le cahier des charges',
            'description' => 'Savoir interpréter et analyser les besoins clients',
            'module_id' => 1
        ]);

        Competence::create([
            'id' => 2,
            'nom' => 'Planifier un projet agile',
            'description' => 'Organiser les sprints et gérer les backlogs',
            'module_id' => 1
        ]);

        // Compétences pour le Module 2 (Développement back-end)
        Competence::create([
            'id' => 3,
            'nom' => 'Créer des API RESTful',
            'description' => 'Développer des endpoints sécurisés avec Laravel',
            'module_id' => 2
        ]);

        Competence::create([
            'id' => 4,
            'nom' => 'Gérer les relations Eloquent',
            'description' => 'Maîtriser les relations entre modèles dans Laravel',
            'module_id' => 2
        ]);

        // Compétences pour le Module 3 (Développement front-end)
        Competence::create([
            'id' => 5,
            'nom' => 'Construire des composants React',
            'description' => 'Créer des interfaces utilisateur dynamiques avec React',
            'module_id' => 3
        ]);

        Competence::create([
            'id' => 6,
            'nom' => 'Gérer l\'état dans React',
            'description' => 'Utiliser les hooks comme useState et useEffect',
            'module_id' => 3
        ]);
    }
}