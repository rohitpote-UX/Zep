<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('seo_settings', function (Blueprint $table) {
            $table->id();
            $table->string('page_key', 64)->unique();
            $table->string('meta_title');
            $table->text('meta_description')->nullable();
            $table->string('og_image')->nullable();
            $table->string('robots', 64)->default('index,follow');
            $table->string('canonical_path')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('seo_settings');
    }
};
