<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('job_openings', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('department');
            $table->string('location');
            $table->string('employment_type', 64)->default('Full-Time');
            $table->text('summary');
            $table->json('responsibilities')->nullable();
            $table->json('requirements')->nullable();
            $table->boolean('is_active')->default(true)->index();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('career_applications', function (Blueprint $table) {
            $table->id();
            $table->string('reference_code', 40)->unique();
            $table->foreignId('job_opening_id')
                ->nullable()
                ->constrained('job_openings')
                ->nullOnDelete();
            $table->string('applicant_name');
            $table->string('email');
            $table->string('phone', 32);
            $table->string('position');
            $table->string('resume_path');
            $table->string('resume_original_name');
            $table->string('resume_mime_type', 128);
            $table->text('message')->nullable();
            $table->string('status', 32)->default('received')->index();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('career_applications');
        Schema::dropIfExists('job_openings');
    }
};
