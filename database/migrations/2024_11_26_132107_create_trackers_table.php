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
        Schema::create('trackers', function (Blueprint $table) {
            $table->id();
            $table->string('browser')->nullable();
            $table->string('operating_system')->nullable();
            $table->string('device')->nullable();
            $table->string('device_model')->nullable(); // You can make this nullable if it's not always available
            $table->string('title')->nullable(); // You can make this nullable if it's not always available
            $table->string('page')->nullable(); // You can make this nullable if it's not always available
            $table->string('ip_address')->nullable();
            $table->string('country')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('trackers');
    }
};
