<?php

namespace App\Policies;

use App\Models\CompanySetting;
use App\Models\User;

class CompanySettingPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->is_active;
    }

    public function view(User $user, CompanySetting $companySetting): bool
    {
        return $user->is_active;
    }

    public function create(User $user): bool
    {
        return $user->isSuperAdmin() && CompanySetting::query()->count() === 0;
    }

    public function update(User $user, CompanySetting $companySetting): bool
    {
        return $user->isEditor();
    }

    public function delete(User $user, CompanySetting $companySetting): bool
    {
        return false;
    }
}
