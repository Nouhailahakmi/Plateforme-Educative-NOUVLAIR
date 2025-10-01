<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('questions', function (Blueprint $table) {
        $table->id();
        $table->string('enonce');
        $table->enum('type', ['Mise en Ordre', 'Vertical mise en ordre', 'Remplissage de Cases Vides', 'QCM']);
        $table->text('description')->nullable();
        $table->time('duree_max');
        $table->integer('score_max');
        $table->text('feedback')->nullable();
        $table->string('exercice_id'); 
        $table->foreign('exercice_id')
          ->references('id')
          ->on('exercices')
          ->onDelete('cascade');
        $table->foreignId('competence_id')->constrained()->onDelete('cascade');
        $table->timestamps();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('questions');
    }
};
