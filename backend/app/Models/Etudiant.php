<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class Etudiant extends Model
{
    use HasApiTokens;
     protected $fillable = [
        'nom',
        'prenom',
        'email',
        'password',
        'date_naissance',
        'sexe',
        'pays',
        'ville',
        'tel',
        'notification_sms',
        'notification_email',
        'photo_profil',
        'status'
    ];
    public function role()
    {
        return $this->belongsTo(Role::class);
    }

    public function groupe()
    {
        return $this->belongsTo(Groupe::class);
    }

    public function tentatives()
    {
        return $this->hasMany(Tentative::class, 'etudiant_matricule', 'id');
    }


    public function historiqueConnexions()
    {
        return $this->hasMany(HistoriqueConnexion::class, 'etudiant_matricule', 'id');
    }


}
