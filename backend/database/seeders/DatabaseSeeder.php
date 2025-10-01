<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Filiere;
use App\Models\Module;
use App\Models\Competence;
use App\Models\Exercice;
use App\Models\Question;
use App\Models\ReponseQuestion;

class DatabaseSeeder extends Seeder
{
    public function run()
{
    $this->call([
        FiliereSeeder::class,
        ModuleSeeder::class, 
        CompetenceSeeder::class,
        ExerciceSeeder::class,
        QuestionSeeder::class,
        ReponseQuestionSeeder::class,
    ]);
}
}