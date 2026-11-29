<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class MigrationAndSchemaTest extends TestCase
{
    use RefreshDatabase;

    public function test_all_zep_database_tables_and_core_columns_exist(): void
    {
        $expectedTables = [
            'users',
            'company_settings',
            'project_categories',
            'projects',
            'project_media',
            'project_progress',
            'services',
            'team_members',
            'testimonials',
            'achievements',
            'blog_categories',
            'blog_posts',
            'enquiries',
            'job_openings',
            'career_applications',
            'seo_settings',
        ];

        foreach ($expectedTables as $table) {
            $this->assertTrue(Schema::hasTable($table), "Expected table [{$table}] is missing.");
        }

        $this->assertTrue(Schema::hasColumns('projects', ['deleted_at', 'client_name_approved', 'is_featured', 'is_published']));
        $this->assertTrue(Schema::hasColumns('project_progress', ['is_progress_approved', 'progress_percentage']));
        $this->assertTrue(Schema::hasColumns('testimonials', ['is_approved']));
        $this->assertTrue(Schema::hasColumns('achievements', ['is_verified']));
        $this->assertTrue(Schema::hasColumns('enquiries', ['reference_code', 'submission_hash', 'consent_given']));
        $this->assertTrue(Schema::hasColumns('career_applications', ['reference_code', 'resume_path', 'resume_mime_type']));
    }
}
