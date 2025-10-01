<?php

namespace Database\Seeders;

use App\Models\Filiere;
use Illuminate\Database\Seeder;

class FiliereSeeder extends Seeder
{
    public function run()
    {
        Filiere::create([
            'id' => 1,
            'nom' => 'Développement Digital',
            'description' => 'Formation aux métiers du développement web et mobile'
        ]);
    }
}