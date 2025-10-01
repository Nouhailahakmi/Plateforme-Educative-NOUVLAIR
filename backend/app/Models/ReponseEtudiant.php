<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ReponseEtudiant extends Model
{
    protected $table = 'reponse_etudiants';

    protected $fillable = [
        'tentative_id',
        'question_id',
        'enonce',
        'estcorrecte',
        'duree',
        'score',
        'order'
    ];

    public function tentative()
    {
        return $this->belongsTo(Tentative::class, 'tentative_id');
    }

    public function question()
    {
        return $this->belongsTo(Question::class, 'question_id');
    }
}