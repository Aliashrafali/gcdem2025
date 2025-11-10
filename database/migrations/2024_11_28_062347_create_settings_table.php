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
        Schema::create('settings', function (Blueprint $table) {
            $table->id();
            $table->string('org_name');
            $table->string('org_email');
            $table->string('org_phone');
            $table->string('org_address')->nullable();
            $table->string('org_logo')->nullable();
            $table->string('org_favicon')->nullable();
            $table->string('org_fb')->nullable();
            $table->string('org_twitter')->nullable();
            $table->string('org_instagram')->nullable();
            $table->string('org_linkedin')->nullable();
            $table->string('org_youtube')->nullable();
            $table->string('org_github')->nullable();
            $table->string('footer_contacts')->nullable();

            $table->string('subscribe_mails')->nullable();
            $table->string('contacts_mails')->nullable();


            
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('settings');
    }
};
