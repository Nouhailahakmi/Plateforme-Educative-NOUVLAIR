<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Tentative extends Model
{
    protected $fillable = [
        'etudiant_matricule',
        'exercice_id',
        'score',
        'questions_count',
        'date',
        'time'
    ];
    
    public function etudiant()
    {
        return $this->belongsTo(Etudiant::class, 'etudiant_matricule');
    }

    public function exercice()
    {
        return $this->belongsTo(Exercice::class, 'exercice_id');
    }

    public function reponseEtudiants()
    {
        return $this->hasMany(ReponseEtudiant::class, 'tentative_id');
    }
}
