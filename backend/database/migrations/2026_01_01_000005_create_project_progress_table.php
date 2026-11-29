<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('project_progress', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_id')
                ->constrained('projects')
                ->cascadeOnDelete();
            $table->string('stage_name');
            $table->text('description')->nullable();
            $table->unsignedTinyInteger('progress_percentage')->nullable();
            $table->boolean('is_progress_approved')->default(false);
            $table->date('update_date')->nullable();
            $table->foreignId('media_id')
                ->nullable()
                ->constrained('project_media')
                ->nullOnDelete();
            $table->boolean('is_published')->default(false)->index();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('project_progress');
    }
};
