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
        Schema::create('blogs', function (Blueprint $table) {
            $table->id();
            $table->string('title'); // Blog title
            $table->string('slug')->unique(); // URL-friendly unique slug
            $table->text('content'); // Blog content
            $table->string('thumbnail')->nullable(); // Feature image
            $table->string('image')->nullable(); // Feature image
            $table->foreignId('user_id')->constrained()->onDelete('cascade'); // Author (foreign key)
            $table->boolean('is_published')->default(false); 
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('blogs');
    }
};
