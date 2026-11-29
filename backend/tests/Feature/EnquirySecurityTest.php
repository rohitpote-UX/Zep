<?php

namespace Tests\Feature;

use App\Mail\EnquiryReceivedMail;
use App\Models\CompanySetting;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class EnquirySecurityTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Cache::flush();
    }

    private function validPayload(): array
    {
        return [
            'name' => 'Alex Rivera',
            'phone' => '+1 512 555 0144',
            'email' => 'alex@architecture.example',
            'interested_service' => 'Integrated Design & Build',
            'project_location' => 'Austin, TX',
            'message' => 'Looking to construct a 650 sqm limestone residence beginning Q3.',
            'consent' => true,
            'website_url' => '',
        ];
    }

    public function test_enquiry_submission_persists_sends_email_and_blocks_duplicates(): void
    {
        Mail::fake();

        CompanySetting::query()->create([
            'company_name' => 'ZEP Construction',
            'email' => 'studio@zepconstruction.example',
        ]);

        $response = $this->postJson('/api/v1/enquiries', $this->validPayload());
        $response->assertCreated()
            ->assertJsonStructure(['message', 'data' => ['reference_code', 'status']]);

        $this->assertDatabaseHas('enquiries', [
            'email' => 'alex@architecture.example',
            'status' => 'new',
            'consent_given' => true,
        ]);

        Mail::assertQueued(EnquiryReceivedMail::class);

        // Duplicate submission within 10 minutes returns 409 Conflict
        $this->postJson('/api/v1/enquiries', $this->validPayload())
            ->assertStatus(409)
            ->assertJsonPath('code', 'DUPLICATE_ENQUIRY');
    }

    public function test_enquiry_validation_honeypot_and_rate_limiting(): void
    {
        // Invalid payload -> 422 JSON
        $this->postJson('/api/v1/enquiries', ['name' => 'A'])
            ->assertUnprocessable()
            ->assertJsonPath('code', 'VALIDATION_ERROR');

        // Populated honeypot -> 422 JSON
        $spam = $this->validPayload();
        $spam['website_url'] = 'https://spam-bot.invalid';
        $this->postJson('/api/v1/enquiries', $spam)->assertUnprocessable();

        // Rate limit (5 requests/min per IP) -> 6th hits 429 (isolated IP for clean 5+1 count)
        for ($i = 1; $i <= 5; $i++) {
            $payload = $this->validPayload();
            $payload['message'] = "Unique project message number {$i} for rate limit validation test.";
            $this->withServerVariables(['REMOTE_ADDR' => '203.0.113.50'])
                ->postJson('/api/v1/enquiries', $payload)
                ->assertCreated();
        }

        $sixth = $this->validPayload();
        $sixth['message'] = 'Sixth enquiry message exceeding throttle limit.';
        $this->withServerVariables(['REMOTE_ADDR' => '203.0.113.50'])
            ->postJson('/api/v1/enquiries', $sixth)
            ->assertStatus(429)
            ->assertJsonPath('code', 'RATE_LIMITED');
    }
}
