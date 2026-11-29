<?php

namespace App\Policies;

use App\Models\CareerApplication;
use App\Models\User;

class CareerApplicationPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->is_active;
    }

    public function view(User $user, CareerApplication $careerApplication): bool
    {
        return $user->is_active;
    }

    public function create(User $user): bool
    {
        return false;
    }

    public function update(User $user, CareerApplication $careerApplication): bool
    {
        return $user->isEditor();
    }

    public function delete(User $user, CareerApplication $careerApplication): bool
    {
        return $user->isSuperAdmin();
    }

    public function downloadResume(User $user, CareerApplication $careerApplication): bool
    {
        return $user->isEditor();
    }
}
