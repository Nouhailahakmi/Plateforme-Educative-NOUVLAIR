<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Etudiant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $request->validate([
            'nom' => 'required|string',
            'prenom' => 'required|string',
            'email' => 'required|email|unique:etudiants',
            'password' => 'required|confirmed',
            'date_naissance' => 'required|date',
            'sexe' => 'required|in:M,F',
            'pays' => 'required|string',
            'ville' => 'required|string',
            'tel' => 'required|string'
        ]);

        $etudiant = Etudiant::create([
            'nom' => $request->nom,
            'prenom' => $request->prenom,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'date_naissance' => $request->date_naissance,
            'sexe' => $request->sexe,
            'pays' => $request->pays,
            'ville' => $request->ville,
            'tel' => $request->tel
        ]);

        $token = $etudiant->createToken('auth_token')->plainTextToken;

        return response()->json([
            'token' => $token,
            'etudiant' => $etudiant
        ]);
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required'
        ]);

        $etudiant = Etudiant::where('email', $request->email)->first();

        if (!$etudiant || !Hash::check($request->password, $etudiant->password)) {
            throw ValidationException::withMessages([
                'email' => ['Les identifiants sont incorrects.'],
            ]);
        }

        $token = $etudiant->createToken('auth_token')->plainTextToken;

        return response()->json([
            'token' => $token,
            'etudiant' => $etudiant
        ]);
    }
}