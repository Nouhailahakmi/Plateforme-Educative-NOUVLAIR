<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tentatives', function (Blueprint $table) {
            $table->id();
            $table->date('date');
            $table->time('time');
            $table->unsignedBigInteger('exercice_id');
            $table->unsignedBigInteger('etudiant_matricule');
            $table->float('score');
            $table->integer('questions_count');
            $table->foreign('etudiant_matricule')->references('id')->on('etudiants')->onDelete('cascade');
            $table->foreign('exercice_id')->references('id')->on('exercices')->onDelete('cascade');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tentatives');
    }
};