<?php

namespace App\Policies;

use App\Models\Project;
use App\Models\User;

class ProjectPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->is_active;
    }

    public function view(User $user, Project $project): bool
    {
        return $user->is_active;
    }

    public function create(User $user): bool
    {
        return $user->isEditor();
    }

    public function update(User $user, Project $project): bool
    {
        return $user->isEditor();
    }

    /**
     * Safeguard: Only super admins may soft-delete projects, and published featured
     * projects must be unpublished/unfeatured before deletion.
     */
    public function delete(User $user, Project $project): bool
    {
        if (!$user->isSuperAdmin()) {
            return false;
        }

        return !($project->is_published && $project->is_featured);
    }

    public function deleteAny(User $user): bool
    {
        return false;
    }

    public function restore(User $user, Project $project): bool
    {
        return $user->isSuperAdmin();
    }

    public function forceDelete(User $user, Project $project): bool
    {
        return $user->isSuperAdmin() && $project->trashed();
    }
}
