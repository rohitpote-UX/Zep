<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->foreignId('category_id')
                ->constrained('project_categories')
                ->restrictOnDelete();
            $table->string('location');
            $table->text('description');
            $table->longText('overview')->nullable();
            $table->text('challenges')->nullable();
            $table->text('execution_approach')->nullable();
            $table->string('status', 32)->default('ongoing')->index();
            $table->string('completion_year', 16)->nullable()->index();
            $table->date('start_date')->nullable();
            $table->date('completion_date')->nullable();
            $table->string('built_up_area')->nullable();
            $table->string('scope_of_work')->nullable();
            $table->string('architect')->nullable();
            $table->string('construction_stage')->nullable();
            $table->string('client_name')->nullable();
            $table->boolean('client_name_approved')->default(false);
            $table->unsignedInteger('project_order')->default(0)->index();
            $table->boolean('is_featured')->default(false)->index();
            $table->boolean('is_published')->default(false)->index();
            $table->string('seo_title')->nullable();
            $table->text('seo_description')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};
