<?php

namespace App\Models;


use Illuminate\Database\Eloquent\Model;

class Question extends Model
{
    
    public function exercice()
    {
        return $this->belongsTo(Exercice::class);
    }

    public function competence()
    {
        return $this->belongsTo(Competence::class);
    }

    public function reponseQuestions()
    {
        return $this->hasMany(ReponseQuestion::class);
    }
    public function reponseEtudiants()
    {
        return $this->hasMany(ReponseEtudiant::class);
    }
}