<?php

namespace Database\Seeders;

use App\Models\Achievement;
use App\Models\CompanySetting;
use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\ProjectMedia;
use App\Models\ProjectProgress;
use App\Models\Service;
use App\Models\TeamMember;
use App\Models\Testimonial;
use Illuminate\Database\Seeder;

class E2eVerificationSeeder extends Seeder
{
    public function run(): void
    {
        $this->call(DatabaseSeeder::class);

        CompanySetting::query()->updateOrCreate(
            ['id' => 1],
            [
                'company_name' => 'ZEP Construction',
                'legal_name' => 'ZEP Construction LLC',
                'founded_year' => '2016',
                'tagline' => 'Precision built in stone, timber, concrete, and light.',
                'description' => 'Architectural construction, bespoke residences, and commercial environments delivered with disciplined craft.',
                'about_content' => 'ZEP Construction integrates structural engineering, material testing, and accountable site leadership.',
                'history_content' => 'Founded to bridge architectural intent and field build quality.',
                'vision' => 'Set a quiet benchmark for architectural permanence and transparent execution.',
                'mission' => 'Deliver enduring residential and commercial structures through disciplined engineering.',
                'hero_headline' => "Building spaces.\nCreating lasting value.",
                'hero_subheadline' => 'Architectural construction and precision real estate delivery.',
                'hero_primary_cta' => 'Start a Project',
                'hero_image' => '/images/hero/zep-hero-desktop.jpg',
                'hero_mobile_image' => '/images/hero/zep-hero-mobile.jpg',
                'intro_image' => '/images/company/zep-company-practice.jpg',
                'studio_detail_image' => '/images/company/zep-studio-detail.jpg',
                'address' => '410 Congress Ave',
                'city' => 'Austin',
                'country' => 'USA',
                'postal_code' => '78701',
                'phone' => '+1 512 555 0100',
                'whatsapp' => '+1 512 555 0100',
                'email' => 'studio@zepconstruction.example',
                'studio_hours' => 'Mon–Fri, 08:30–18:00',
                'strengths' => [
                    ['title' => 'Single-Point Delivery', 'description' => 'Integrated pre-construction, structural coordination, and site execution.'],
                    ['title' => 'Material Precision', 'description' => 'On-site mock-up verification across stone, concrete, timber, and bronze.'],
                ],
                'speculative_careers_enabled' => false,
                'newsletter_enabled' => false,
            ]
        );

        $residential = ProjectCategory::query()->where('slug', 'private-residential')->firstOrFail();
        $commercial = ProjectCategory::query()->where('slug', 'commercial-cultural')->firstOrFail();

        $p1 = Project::query()->updateOrCreate(
            ['slug' => 'limestone-courtyard-residence'],
            [
                'title' => 'The Limestone Courtyard Residence',
                'category_id' => $residential->id,
                'location' => 'Austin, USA',
                'description' => 'Monolithic cast-in-situ concrete cantilevers paired with hand-dressed limestone plinths.',
                'overview' => 'Sheltered limestone courtyard residence pairing thermal overhangs with travertine slabs.',
                'execution_approach' => 'Full-scale mock-up pours calibrated aggregate tone and bronze window junctions.',
                'status' => Project::STATUS_COMPLETED,
                'completion_year' => '2025',
                'built_up_area' => '840 sq m',
                'scope_of_work' => 'Design & Build Turnkey',
                'construction_stage' => 'Completed Handover',
                'project_order' => 1,
                'is_featured' => true,
                'is_published' => true,
            ]
        );

        ProjectMedia::query()->firstOrCreate(
            ['project_id' => $p1->id, 'file_path' => '/images/completed/zep-limestone-courtyard.jpg'],
            [
                'media_type' => ProjectMedia::TYPE_IMAGE,
                'gallery_category' => 'completed_projects',
                'alt_text' => 'Minimalist limestone courtyard residence built by ZEP Construction',
                'caption' => 'Courtyard terrace elevation',
                'is_cover' => true,
                'show_in_gallery' => true,
                'sort_order' => 1,
            ]
        );

        $p2 = Project::query()->updateOrCreate(
            ['slug' => 'atrium-commercial-headquarters'],
            [
                'title' => 'Atrium Commercial Headquarters',
                'category_id' => $commercial->id,
                'location' => 'Austin, USA',
                'description' => 'Post-tensioned long-span floor plates around a triple-height daylight atrium.',
                'overview' => 'Commercial workplace pairing exposed concrete cores with sandstone cladding.',
                'execution_approach' => 'BIM clash coordination prior to rebar fabrication.',
                'status' => Project::STATUS_ONGOING,
                'completion_year' => '2026',
                'built_up_area' => '4,200 sq m',
                'scope_of_work' => 'Core, Shell & Facade',
                'construction_stage' => 'Facade & MEP Rough-In',
                'project_order' => 2,
                'is_featured' => true,
                'is_published' => true,
            ]
        );

        $m2 = ProjectMedia::query()->firstOrCreate(
            ['project_id' => $p2->id, 'file_path' => '/images/ongoing/zep-atrium-headquarters.jpg'],
            [
                'media_type' => ProjectMedia::TYPE_IMAGE,
                'gallery_category' => 'ongoing_projects',
                'alt_text' => 'Triple-height commercial atrium structure with concrete columns',
                'caption' => 'Atrium daylight shaft construction',
                'is_cover' => true,
                'show_in_gallery' => true,
                'sort_order' => 2,
            ]
        );

        ProjectProgress::query()->firstOrCreate(
            ['project_id' => $p2->id, 'stage_name' => 'Facade & MEP Rough-In'],
            [
                'description' => 'Structural core complete; bronze louver installation underway.',
                'progress_percentage' => 64,
                'is_progress_approved' => true,
                'update_date' => '2026-10-15',
                'media_id' => $m2->id,
                'is_published' => true,
            ]
        );

        Service::query()->where('slug', 'design-build-delivery')->update(['image' => '/images/company/zep-company-practice.jpg']);
        Service::query()->where('slug', 'bespoke-residential')->update(['image' => '/images/completed/zep-limestone-courtyard.jpg']);
        Service::query()->where('slug', 'commercial-developments')->update(['image' => '/images/ongoing/zep-atrium-headquarters.jpg']);
        Service::query()->where('slug', 'development-advisory')->update(['image' => '/images/company/zep-studio-detail.jpg']);

        TeamMember::query()->firstOrCreate(
            ['name' => 'Elena Vance'],
            [
                'designation' => 'Managing Director & Principal Builder',
                'biography' => 'Leads structural delivery governance and craft standards.',
                'is_owner' => true,
                'display_order' => 1,
                'is_published' => true,
            ]
        );

        Achievement::query()->firstOrCreate(
            ['title' => 'Years of Practice'],
            ['achievement_value' => '10', 'achievement_suffix' => '+', 'is_verified' => true, 'sort_order' => 1]
        );

        Testimonial::query()->firstOrCreate(
            ['client_name' => 'David Harlan'],
            [
                'designation' => 'Homeowner',
                'testimonial' => 'Every junction between cast concrete and bronze joinery met the highest architectural tolerances.',
                'related_project_id' => $p1->id,
                'is_approved' => true,
                'sort_order' => 1,
            ]
        );
    }
}
