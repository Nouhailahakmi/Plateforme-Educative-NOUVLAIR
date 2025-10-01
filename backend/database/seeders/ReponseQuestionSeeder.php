<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\ReponseQuestion;
use App\Models\Question;

class ReponseQuestionSeeder extends Seeder
{
    public function run()
    {
        // Retrieve question IDs by enonce
        $question1 = Question::where('enonce', 'Quel est l\'objectif principal d\'un cahier des charges ?')->firstOrFail();
        $question2 = Question::where('enonce', 'Que doit contenir un cahier des charges ?')->firstOrFail();
        $question3 = Question::where('enonce', 'Création d\'un composant React')->firstOrFail();
        $question4 = Question::where('enonce', 'Création d\'un Compteur de Clics React')->firstOrFail();
        $question5 = Question::where('enonce', 'Gestion d\'un Toggle en React')->firstOrFail();
        $question6 = Question::where('enonce', 'Composant React avec useEffect')->firstOrFail();
        $question7 = Question::where('enonce', 'Quelle méthode Laravel valide les données d\'une requête HTTP ?')->firstOrFail();
        $question8 = Question::where('enonce', 'Quel fichier définit les routes dans Laravel ?')->firstOrFail();
        $question9 = Question::where('enonce', 'Définir une relation One-to-Many dans Eloquent')->firstOrFail();
        $question10 = Question::where('enonce', 'Utiliser une relation Eloquent')->firstOrFail();

        // Réponses pour Question 1 (QCM)
        ReponseQuestion::create([
            'contenu' => 'Définir les spécifications techniques détaillées uniquement',
            'estcorrect' => false,
            'order' => 1,
            'question_id' => $question1->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'Établir un cadre précis des besoins et attentes du client',
            'estcorrect' => true,
            'order' => 2,
            'question_id' => $question1->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'Lister uniquement les contraintes budgétaires',
            'estcorrect' => false,
            'order' => 3,
            'question_id' => $question1->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'Créer un document légal pour protéger l\'entreprise',
            'estcorrect' => false,
            'order' => 4,
            'question_id' => $question1->id
        ]);

        // Réponses pour Question 2 (QCM)
        ReponseQuestion::create([
            'contenu' => 'Besoins fonctionnels et non fonctionnels',
            'estcorrect' => true,
            'order' => 1,
            'question_id' => $question2->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'Code source du projet',
            'estcorrect' => false,
            'order' => 2,
            'question_id' => $question2->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'Plan marketing',
            'estcorrect' => false,
            'order' => 3,
            'question_id' => $question2->id
        ]);

        // Réponses pour Question 4 (Mise en Ordre)
        ReponseQuestion::create([
            'contenu' => 'Initialiser l\'état du compteur avec useState. ',
            'description' => 'const [count, setCount] = useState(0);',
            'estcorrect' => true,
            'order' => 1,
            'question_id' => $question4->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'Créer le bouton qui incrémente le compteur. ',
            'description' => '<button onClick={() => setCount(count + 1)}>Cliquer</button>',
            'estcorrect' => true,
            'order' => 2,
            'question_id' => $question4->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'Afficher le nombre de clics dans l\'interface.',
            'description' => ' return <div>Clics: {count}</div>;',
            'estcorrect' => true,
            'order' => 3,
            'question_id' => $question4->id
        ]);

        // Réponses pour Question 5 (Mise en Ordre)
        ReponseQuestion::create([
            'contenu' => 'Initialiser l\'état de visibilité. ',
            'description' => 'const [isVisible, setIsVisible] = useState(false);',
            'estcorrect' => true,
            'order' => 1,
            'question_id' => $question5->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'Créer un bouton pour basculer la visibilité. ',
            'description' => '<button onClick={() => setIsVisible(!isVisible)}>Basculer</button>',
            'estcorrect' => true,
            'order' => 2,
            'question_id' => $question5->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'Afficher conditionnellement le contenu. ',
            'description' => 'return <div>{isVisible && <p>Contenu visible</p>}</div>;',
            'estcorrect' => true,
            'order' => 3,
            'question_id' => $question5->id
        ]);

        // Réponses pour Question 3 (Vertical mise en ordre)
        ReponseQuestion::create([
            'contenu' => 'function Button() {',
            'estcorrect' => true,
            'order' => 1,
            'question_id' => $question3->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'const [text, setText] = useState(\'Cliquez-moi\')',
            'estcorrect' => true,
            'order' => 2,
            'question_id' => $question3->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'const handleClick = () => setText(\'Cliqué!\')',
            'estcorrect' => true,
            'order' => 3,
            'question_id' => $question3->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'return <button onClick={handleClick}>{text}</button>',
            'estcorrect' => true,
            'order' => 4,
            'question_id' => $question3->id
        ]);
        ReponseQuestion::create([
            'contenu' => '}',
            'estcorrect' => true,
            'order' => 5,
            'question_id' => $question3->id
        ]);

        // Réponses pour Question 6 (Vertical mise en ordre)
        ReponseQuestion::create([
            'contenu' => 'function DataLoader() {',
            'estcorrect' => true,
            'order' => 1,
            'question_id' => $question6->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'const [data, setData] = useState(null);',
            'estcorrect' => true,
            'order' => 2,
            'question_id' => $question6->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'useEffect(() => { fetchData(); }, []);',
            'estcorrect' => true,
            'order' => 3,
            'question_id' => $question6->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'return <div>{data ? data : \'Chargement...\'}</div>;',
            'estcorrect' => true,
            'order' => 4,
            'question_id' => $question6->id
        ]);
        ReponseQuestion::create([
            'contenu' => '}',
            'estcorrect' => true,
            'order' => 5,
            'question_id' => $question6->id
        ]);

        // Réponses pour Question 7 (QCM)
        ReponseQuestion::create([
            'contenu' => 'validate()',
            'estcorrect' => true,
            'order' => 1,
            'question_id' => $question7->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'request()',
            'estcorrect' => false,
            'order' => 2,
            'question_id' => $question7->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'check()',
            'estcorrect' => false,
            'order' => 3,
            'question_id' => $question7->id
        ]);

        // Réponses pour Question 8 (QCM)
        ReponseQuestion::create([
            'contenu' => 'web.php',
            'estcorrect' => true,
            'order' => 1,
            'question_id' => $question8->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'routes.php',
            'estcorrect' => false,
            'order' => 2,
            'question_id' => $question8->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'config.php',
            'estcorrect' => false,
            'order' => 3,
            'question_id' => $question8->id
        ]);

        // Réponses pour Question 9 (Mise en Ordre)
        ReponseQuestion::create([
            'contenu' => 'Définir la méthode hasMany dans le modèle parent.',
            'estcorrect' => true,
            'order' => 1,
            'question_id' => $question9->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'Définir la méthode belongsTo dans le modèle enfant.',
            'estcorrect' => true,
            'order' => 2,
            'question_id' => $question9->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'Ajouter les clés étrangères dans la migration.',
            'estcorrect' => true,
            'order' => 3,
            'question_id' => $question9->id
        ]);

        // Réponses pour Question 10 (Mise en Ordre)
        ReponseQuestion::create([
            'contenu' => 'Récupérer le modèle parent. ',
            'description' => '$parent = Parent::find(1);',
            'estcorrect' => true,
            'order' => 1,
            'question_id' => $question10->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'Accéder à la relation.',
            'description' => ' $enfants = $parent->enfants;',
            'estcorrect' => true,
            'order' => 2,
            'question_id' => $question10->id
        ]);
        ReponseQuestion::create([
            'contenu' => 'Boucler sur les enfants. }',
            'description' => 'foreach ($enfants as $enfant) { ... ',
            'estcorrect' => true,
            'order' => 3,
            'question_id' => $question10->id
        ]);
    }
}