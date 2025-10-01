<?php

namespace App\Models;


use Illuminate\Database\Eloquent\Model;

class Exercice extends Model
{

    public function questions()
    {
        return $this->hasMany(Question::class);
    }
}