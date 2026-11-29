<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('company_settings', function (Blueprint $table) {
            $table->id();
            $table->string('company_name');
            $table->string('legal_name')->nullable();
            $table->string('registration_number')->nullable();
            $table->string('founded_year', 24)->nullable();
            $table->string('logo')->nullable();
            $table->string('favicon')->nullable();
            $table->string('tagline')->nullable();
            $table->text('description')->nullable();
            $table->longText('about_content')->nullable();
            $table->text('history_content')->nullable();
            $table->text('vision')->nullable();
            $table->text('mission')->nullable();
            $table->string('hero_headline')->nullable();
            $table->string('hero_subheadline')->nullable();
            $table->string('hero_primary_cta')->nullable();
            $table->string('hero_image')->nullable();
            $table->string('hero_mobile_image')->nullable();
            $table->string('hero_video')->nullable();
            $table->string('intro_image')->nullable();
            $table->string('studio_detail_image')->nullable();
            $table->string('address')->nullable();
            $table->string('city')->nullable();
            $table->string('country')->nullable();
            $table->string('postal_code', 32)->nullable();
            $table->string('phone', 64)->nullable();
            $table->string('whatsapp', 64)->nullable();
            $table->string('email')->nullable();
            $table->string('studio_hours')->nullable();
            $table->string('map_url', 1000)->nullable();
            $table->string('map_embed_url', 1000)->nullable();
            $table->json('social_links')->nullable();
            $table->json('strengths')->nullable();
            $table->json('certifications')->nullable();
            $table->string('seo_title')->nullable();
            $table->text('seo_description')->nullable();
            $table->string('seo_image')->nullable();
            $table->boolean('speculative_careers_enabled')->default(false);
            $table->boolean('newsletter_enabled')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('company_settings');
    }
};
