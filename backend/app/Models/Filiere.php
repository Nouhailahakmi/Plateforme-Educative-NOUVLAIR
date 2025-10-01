<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Filiere extends Model
{
    public function modules()
    {
        return $this->hasMany(Module::class);
    }

    public function groupes()
    {
        return $this->hasMany(Groupe::class);
    }
}
