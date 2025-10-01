<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Module;

class ModuleSeeder extends Seeder
{
    public function run()
    {
        Module::create([
            'id' => 1,
            'nom' => 'Adopter l\'approche agile',
            'description' => 'Maîtriser la méthodologie agile et ses outils',
            'filiere_id' => 1
        ]);

        Module::create([
            'id' => 2,
            'nom' => 'Développement back-end',
            'description' => 'Apprendre les bases du développement serveur avec Laravel',
            'filiere_id' => 1
        ]);

        Module::create([
            'id' => 3,
            'nom' => 'Développement front-end',
            'description' => 'Maîtriser les technologies front-end comme React',
            'filiere_id' => 1
        ]);
    }
}