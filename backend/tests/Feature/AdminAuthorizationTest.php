<?php

namespace Tests\Feature;

use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AdminAuthorizationTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_panel_requires_authentication_and_enforces_rbac_policies(): void
    {
        // Guest redirected to login
        $this->get('/admin')->assertRedirect('/admin/login');
        $this->get('/admin/projects')->assertRedirect('/admin/login');

        $category = ProjectCategory::query()->create([
            'name' => 'Commercial',
            'slug' => 'commercial',
        ]);

        $featuredPublished = Project::query()->create([
            'title' => 'Atrium HQ',
            'slug' => 'atrium-hq',
            'category_id' => $category->id,
            'location' => 'Austin',
            'description' => 'Commercial tower.',
            'is_featured' => true,
            'is_published' => true,
        ]);

        $viewer = User::query()->create([
            'name' => 'Viewer User',
            'email' => 'viewer@zep.test',
            'password' => Hash::make('StrongPassword123!'),
            'role' => User::ROLE_VIEWER,
            'is_active' => true,
        ]);

        $editor = User::query()->create([
            'name' => 'Editor User',
            'email' => 'editor@zep.test',
            'password' => Hash::make('StrongPassword123!'),
            'role' => User::ROLE_EDITOR,
            'is_active' => true,
        ]);

        $superAdmin = User::query()->create([
            'name' => 'Super Admin',
            'email' => 'admin@zep.test',
            'password' => Hash::make('StrongPassword123!'),
            'role' => User::ROLE_SUPER_ADMIN,
            'is_active' => true,
        ]);

        $inactive = User::query()->create([
            'name' => 'Disabled User',
            'email' => 'disabled@zep.test',
            'password' => Hash::make('StrongPassword123!'),
            'role' => User::ROLE_SUPER_ADMIN,
            'is_active' => false,
        ]);

        // Viewer read-only
        $this->assertTrue($viewer->can('viewAny', Project::class));
        $this->assertFalse($viewer->can('create', Project::class));
        $this->assertFalse($viewer->can('delete', $featuredPublished));

        // Editor can create/update but cannot delete projects
        $this->assertTrue($editor->can('create', Project::class));
        $this->assertTrue($editor->can('update', $featuredPublished));
        $this->assertFalse($editor->can('delete', $featuredPublished));

        // Super admin safeguard prevents deleting live featured project until unfeatured/unpublished
        $this->assertFalse($superAdmin->can('delete', $featuredPublished));
        $featuredPublished->update(['is_featured' => false]);
        $this->assertTrue($superAdmin->can('delete', $featuredPublished));

        // Authenticated super admin loads Filament dashboard cleanly
        $this->actingAs($superAdmin)->get('/admin')->assertOk();

        // Disabled user blocked from Filament dashboard
        $this->actingAs($inactive)->get('/admin')->assertForbidden();
    }
}
