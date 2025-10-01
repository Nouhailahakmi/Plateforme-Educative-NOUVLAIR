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
        Schema::create('temoinages', function (Blueprint $table) {
            $table->id();
            $table->text('contenu');
            $table->boolean('validation')->default(false);
            $table->string('email');
            $table->string('etudiant_matricule');
            $table->timestamps();
        
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('temoinages');
    }
};
