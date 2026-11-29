<?php

namespace Tests\Feature;

use App\Models\Achievement;
use App\Models\BlogCategory;
use App\Models\BlogPost;
use App\Models\CompanySetting;
use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\ProjectMedia;
use App\Models\ProjectProgress;
use App\Models\Service;
use App\Models\TeamMember;
use App\Models\Testimonial;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PublicApiEndpointsTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_endpoints_return_expected_structures_and_withhold_unapproved_data(): void
    {
        CompanySetting::query()->create([
            'company_name' => 'ZEP Construction',
            'city' => 'Austin',
            'country' => 'USA',
            'email' => 'studio@zepconstruction.example',
        ]);

        $cat = ProjectCategory::query()->create([
            'name' => 'Private Residential',
            'slug' => 'private-residential',
            'sort_order' => 1,
        ]);

        $publishedProject = Project::query()->create([
            'title' => 'Limestone Courtyard Residence',
            'slug' => 'limestone-courtyard-residence',
            'category_id' => $cat->id,
            'location' => 'Austin, USA',
            'description' => 'Cast concrete and limestone residence.',
            'status' => Project::STATUS_ONGOING,
            'completion_year' => '2026',
            'client_name' => 'Confidential Owner',
            'client_name_approved' => false,
            'is_featured' => true,
            'is_published' => true,
        ]);

        Project::query()->create([
            'title' => 'Internal Draft Residence',
            'slug' => 'internal-draft-residence',
            'category_id' => $cat->id,
            'location' => 'Austin, USA',
            'description' => 'Unpublished draft.',
            'status' => Project::STATUS_COMPLETED,
            'is_featured' => true,
            'is_published' => false,
        ]);

        $media = ProjectMedia::query()->create([
            'project_id' => $publishedProject->id,
            'media_type' => ProjectMedia::TYPE_IMAGE,
            'gallery_category' => 'ongoing_projects',
            'file_path' => 'projects/media/courtyard.jpg',
            'alt_text' => 'Limestone residence view',
            'is_cover' => true,
            'show_in_gallery' => true,
        ]);

        // Unapproved progress percentage must be withheld as null in public API
        ProjectProgress::query()->create([
            'project_id' => $publishedProject->id,
            'stage_name' => 'Superstructure Framing',
            'progress_percentage' => 72,
            'is_progress_approved' => false,
            'update_date' => '2026-05-01',
            'media_id' => $media->id,
            'is_published' => true,
        ]);

        Service::query()->create([
            'title' => 'Design & Build',
            'slug' => 'design-build',
            'description' => 'Turnkey construction management.',
            'is_published' => true,
        ]);

        TeamMember::query()->create([
            'name' => 'Jane Architect',
            'designation' => 'Principal Director',
            'is_published' => true,
        ]);

        Testimonial::query()->create([
            'client_name' => 'Unapproved Client',
            'testimonial' => 'Should not leak publicly.',
            'is_approved' => false,
        ]);
        Testimonial::query()->create([
            'client_name' => 'Approved Client',
            'testimonial' => 'Exceptional site discipline and finishing.',
            'related_project_id' => $publishedProject->id,
            'is_approved' => true,
        ]);

        Achievement::query()->create([
            'title' => 'Unverified Claim',
            'achievement_value' => '999',
            'is_verified' => false,
        ]);
        Achievement::query()->create([
            'title' => 'Projects Delivered',
            'achievement_value' => '24',
            'achievement_suffix' => '+',
            'is_verified' => true,
        ]);

        $blogCat = BlogCategory::query()->create(['name' => 'Engineering', 'slug' => 'engineering']);
        BlogPost::query()->create([
            'title' => 'Board-Formed Concrete Craft',
            'slug' => 'board-formed-concrete-craft',
            'content' => '<p>Technical methodology details.</p>',
            'author' => 'ZEP Studio',
            'category_id' => $blogCat->id,
            'published_at' => now()->subDay(),
            'is_published' => true,
        ]);

        $this->getJson('/api/v1/health')->assertOk()->assertJsonPath('status', 'ok');
        $this->getJson('/api/v1/company')->assertOk()->assertJsonPath('data.company_name', 'ZEP Construction');

        // Only published project returned; unapproved client_name & unapproved progress withheld
        $this->getJson('/api/v1/projects')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.slug', 'limestone-courtyard-residence')
            ->assertJsonPath('data.0.progress_percentage', null);

        $this->getJson('/api/v1/projects/featured')
            ->assertOk()
            ->assertJsonCount(1, 'data');

        $this->getJson('/api/v1/projects/limestone-courtyard-residence')
            ->assertOk()
            ->assertJsonPath('data.client_name', null)
            ->assertJsonPath('data.progress_updates.0.progress_percentage', null);

        $this->getJson('/api/v1/projects/internal-draft-residence')->assertNotFound();
        $this->getJson('/api/v1/projects/categories')->assertOk()->assertJsonCount(1, 'data');
        $this->getJson('/api/v1/services')->assertOk()->assertJsonCount(1, 'data');
        $this->getJson('/api/v1/services/design-build')->assertOk();
        $this->getJson('/api/v1/team')->assertOk()->assertJsonCount(1, 'data');

        $this->getJson('/api/v1/testimonials')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.client_name', 'Approved Client');

        $this->getJson('/api/v1/achievements')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.title', 'Projects Delivered');

        $this->getJson('/api/v1/gallery')->assertOk()->assertJsonCount(1, 'data');
        $this->getJson('/api/v1/blog')->assertOk()->assertJsonCount(1, 'data');
        $this->getJson('/api/v1/blog/board-formed-concrete-craft')->assertOk();
        $this->getJson('/api/v1/seo')->assertOk();
    }
}
