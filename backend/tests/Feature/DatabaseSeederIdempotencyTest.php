<?php

namespace Tests\Feature;

use App\Models\CompanySetting;
use App\Models\SeoSetting;
use App\Models\Service;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DatabaseSeederIdempotencyTest extends TestCase
{
    use RefreshDatabase;

    public function test_database_seeder_populates_seven_services_mission_and_five_strengths_idempotently(): void
    {
        $this->seed(DatabaseSeeder::class);
        $this->seed(DatabaseSeeder::class);

        $this->assertDatabaseCount('company_settings', 1);
        $this->assertDatabaseCount('services', 7);
        $this->assertDatabaseCount('seo_settings', 10);

        $company = CompanySetting::query()->firstOrFail();
        $this->assertSame('7057897434', $company->phone);
        $this->assertSame(
            'To deliver strong, safe and durable construction to clients using quality materials, skilled manpower and modern construction methods.',
            $company->mission
        );
        $this->assertCount(5, $company->strengths ?? []);

        $titles = Service::query()->orderBy('sort_order')->pluck('title')->all();
        $this->assertSame([
            'Residential Construction',
            'Commercial Construction',
            'Turnkey Projects',
            'Home Renovation',
            'Structural Construction',
            'Construction Supervision & Project Management',
            'Complete Construction with Material',
        ], $titles);

        $this->getJson('/api/v1/services')
            ->assertOk()
            ->assertJsonCount(7, 'data')
            ->assertJsonPath('data.0.title', 'Residential Construction')
            ->assertJsonPath('data.6.title', 'Complete Construction with Material');

        $this->assertSame(
            'ZEP Construction | Residential & Commercial Construction in Maharashtra',
            SeoSetting::query()->where('page_key', 'home')->value('meta_title')
        );
    }
}
