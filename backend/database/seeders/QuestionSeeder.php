<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Question;
use App\Models\Exercice;

class QuestionSeeder extends Seeder
{
    public function run()
    {
        // Retrieve exercice IDs by titre
        $exercice1 = Exercice::where('titre', 'Compréhension des besoins')->firstOrFail();
        $exercice2 = Exercice::where('titre', 'Composants React')->firstOrFail();
        $exercice3 = Exercice::where('titre', 'Utiliser React')->firstOrFail();
        $exercice4 = Exercice::where('titre', 'Création d\'une API Laravel')->firstOrFail();
        $exercice5 = Exercice::where('titre', 'Relations Eloquent')->firstOrFail();

        // Questions pour Exercice 1 (QCM) - Lié à compétence 1 (Analyser le cahier des charges)
        Question::create([
            'enonce' => 'Quel est l\'objectif principal d\'un cahier des charges ?',
            'type' => 'QCM',
            'description' => null,
            'duree_max' => '00:05:00',
            'score_max' => 1,
            'feedback' => 'Le cahier des charges sert à formaliser les besoins et les contraintes du projet.',
            'exercice_id' => $exercice1->id,
            'competence_id' => 1
        ]);

        Question::create([
            'enonce' => 'Que doit contenir un cahier des charges ?',
            'type' => 'QCM',
            'description' => null,
            'duree_max' => '00:05:00',
            'score_max' => 1,
            'feedback' => 'Un cahier des charges inclut les besoins fonctionnels, non fonctionnels, et les contraintes.',
            'exercice_id' => $exercice1->id,
            'competence_id' => 1
        ]);

        // Questions pour Exercice 2 (Mise en Ordre) - Lié à compétence 5 (Construire des composants React)
        Question::create([
            'enonce' => 'Création d\'un Compteur de Clics React',
            'type' => 'Mise en Ordre',
            'description' => 'Créez un compteur interactif avec useState.',
            'duree_max' => '00:10:00',
            'score_max' => 1,
            'feedback' => 'Initialiser l\'état, créer l\'interaction, puis afficher le résultat.',
            'exercice_id' => $exercice2->id,
            'competence_id' => 5
        ]);

        Question::create([
            'enonce' => 'Gestion d\'un Toggle en React',
            'type' => 'Mise en Ordre',
            'description' => 'Créez un composant qui affiche/masque du contenu avec useState.',
            'duree_max' => '00:10:00',
            'score_max' => 1,
            'feedback' => 'L\'ordre est : initialisation de l\'état, gestion du clic, affichage conditionnel.',
            'exercice_id' => $exercice2->id,
            'competence_id' => 5
        ]);

        // Questions pour Exercice 3 (Vertical mise en ordre) - Lié à compétence 5 (Construire des composants React)
        Question::create([
            'enonce' => 'Création d\'un composant React',
            'type' => 'Vertical mise en ordre',
            'description' => 'Remettez dans l\'ordre les éléments pour former un composant React fonctionnel valide.',
            'duree_max' => '00:10:00',
            'score_max' => 1,
            'feedback' => 'Un composant React fonctionnel commence par la déclaration de la fonction, suit avec la déclaration des états si nécessaire, puis contient le code principal et se termine par le retour du JSX.',
            'exercice_id' => $exercice3->id,
            'competence_id' => 5
        ]);

        Question::create([
            'enonce' => 'Composant React avec useEffect',
            'type' => 'Vertical mise en ordre',
            'description' => 'Construisez un composant qui utilise useEffect pour charger des données.',
            'duree_max' => '00:10:00',
            'score_max' => 1,
            'feedback' => 'Déclaration, état, useEffect, JSX, fermeture.',
            'exercice_id' => $exercice3->id,
            'competence_id' => 5
        ]);

        // Questions pour Exercice 4 (QCM) - Lié à compétence 3 (Créer des API RESTful)
        Question::create([
            'enonce' => 'Quelle méthode Laravel valide les données d\'une requête HTTP ?',
            'type' => 'QCM',
            'description' => null,
            'duree_max' => '00:05:00',
            'score_max' => 1,
            'feedback' => 'La méthode validate() est utilisée pour valider les données dans Laravel.',
            'exercice_id' => $exercice4->id,
            'competence_id' => 3
        ]);

        Question::create([
            'enonce' => 'Quel fichier définit les routes dans Laravel ?',
            'type' => 'QCM',
            'description' => null,
            'duree_max' => '00:05:00',
            'score_max' => 1,
            'feedback' => 'Le fichier web.php est utilisé pour définir les routes web.',
            'exercice_id' => $exercice4->id,
            'competence_id' => 3
        ]);

        // Questions pour Exercice 5 (Mise en Ordre) - Lié à compétence 4 (Gérer les relations Eloquent)
        Question::create([
            'enonce' => 'Définir une relation One-to-Many dans Eloquent',
            'type' => 'Mise en Ordre',
            'description' => 'Mettez dans l\'ordre les étapes pour définir une relation One-to-Many.',
            'duree_max' => '00:10:00',
            'score_max' => 1,
            'feedback' => 'Définir la relation dans le modèle parent, puis dans le modèle enfant.',
            'exercice_id' => $exercice5->id,
            'competence_id' => 4
        ]);

        Question::create([
            'enonce' => 'Utiliser une relation Eloquent',
            'type' => 'Mise en Ordre',
            'description' => 'Mettez dans l\'ordre les étapes pour récupérer des données liées.',
            'duree_max' => '00:10:00',
            'score_max' => 1,
            'feedback' => 'Accéder à la relation via le modèle parent.',
            'exercice_id' => $exercice5->id,
            'competence_id' => 4
        ]);
    }
}