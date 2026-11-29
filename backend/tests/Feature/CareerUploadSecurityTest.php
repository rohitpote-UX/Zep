<?php

namespace Tests\Feature;

use App\Models\CareerApplication;
use App\Models\JobOpening;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class CareerUploadSecurityTest extends TestCase
{
    use RefreshDatabase;

    public function test_career_application_rejects_executables_and_stores_pdf_privately(): void
    {
        Storage::fake('local');
        Mail::fake();

        $opening = JobOpening::query()->create([
            'title' => 'Senior Site Engineer',
            'slug' => 'senior-site-engineer',
            'department' => 'Engineering',
            'location' => 'Austin, TX',
            'summary' => 'Lead concrete and facade QA.',
            'is_active' => true,
        ]);

        // Executable PHP upload rejected strictly
        $malicious = UploadedFile::fake()->create('shell.php', 10, 'application/x-php');
        $this->post('/api/v1/careers/applications', [
            'job_opening_id' => $opening->id,
            'applicant_name' => 'Sam Builder',
            'email' => 'sam@example.com',
            'phone' => '+1 512 555 0190',
            'position' => 'Senior Site Engineer',
            'resume' => $malicious,
        ], ['Accept' => 'application/json'])->assertUnprocessable();

        // Valid PDF stored privately
        $pdf = UploadedFile::fake()->create('sam-resume.pdf', 200, 'application/pdf');
        $response = $this->post('/api/v1/careers/applications', [
            'job_opening_id' => $opening->id,
            'applicant_name' => 'Sam Builder',
            'email' => 'sam@example.com',
            'phone' => '+1 512 555 0190',
            'position' => 'Senior Site Engineer',
            'resume' => $pdf,
        ], ['Accept' => 'application/json']);

        $response->assertCreated();
        $application = CareerApplication::query()->firstOrFail();

        Storage::disk('local')->assertExists($application->resume_path);
        $this->assertFalse(file_exists(public_path('storage/'.$application->resume_path)));

        // Unauthenticated download blocked
        $this->get(route('admin.career-applications.resume', $application))
            ->assertRedirect();

        // Viewer role denied resume download (403)
        $viewer = User::query()->create([
            'name' => 'Viewer',
            'email' => 'viewer@zep.test',
            'password' => Hash::make('StrongPassword123!'),
            'role' => User::ROLE_VIEWER,
            'is_active' => true,
        ]);
        $this->actingAs($viewer)
            ->get(route('admin.career-applications.resume', $application))
            ->assertForbidden();

        // Authorized editor allowed resume download
        $editor = User::query()->create([
            'name' => 'Editor',
            'email' => 'editor@zep.test',
            'password' => Hash::make('StrongPassword123!'),
            'role' => User::ROLE_EDITOR,
            'is_active' => true,
        ]);
        $this->actingAs($editor)
            ->get(route('admin.career-applications.resume', $application))
            ->assertOk();
    }
}
