<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('project_media', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_id')
                ->constrained('projects')
                ->cascadeOnDelete();
            $table->string('media_type', 24)->default('image');
            $table->string('gallery_category', 64)->default('architecture')->index();
            $table->string('file_path')->nullable();
            $table->string('video_url', 1000)->nullable();
            $table->string('thumbnail_path')->nullable();
            $table->string('alt_text');
            $table->string('caption')->nullable();
            $table->boolean('is_cover')->default(false)->index();
            $table->boolean('show_in_gallery')->default(true)->index();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('project_media');
    }
};
