<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('enquiries', function (Blueprint $table) {
            $table->id();
            $table->string('reference_code', 40)->unique();
            $table->string('name');
            $table->string('phone', 32);
            $table->string('email');
            $table->string('interested_service');
            $table->string('project_location');
            $table->text('message');
            $table->string('source_page')->nullable();
            $table->boolean('consent_given')->default(false);
            $table->string('submission_hash', 64)->nullable()->index();
            $table->string('ip_address', 45)->nullable();
            $table->string('status', 32)->default('new')->index();
            $table->text('admin_notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('enquiries');
    }
};
