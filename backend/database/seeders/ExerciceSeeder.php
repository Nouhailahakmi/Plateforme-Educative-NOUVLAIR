<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Exercice;

class ExerciceSeeder extends Seeder
{
    public function run()
    {
        Exercice::create([
            'titre' => 'Compréhension des besoins',
            'type' => 'QCM'
        ]);

        Exercice::create([
            'titre' => 'Composants React',
            'type' => 'Mise en Ordre'
        ]);

        Exercice::create([
            'titre' => 'Utiliser React',
            'type' => 'Vertical mise en ordre'
        ]);

        Exercice::create([
            'titre' => 'Création d\'une API Laravel',
            'type' => 'QCM'
        ]);

        Exercice::create([
            'titre' => 'Relations Eloquent',
            'type' => 'Mise en Ordre'
        ]);
    }
}