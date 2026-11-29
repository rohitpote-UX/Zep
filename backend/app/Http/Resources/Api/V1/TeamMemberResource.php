<?php

namespace App\Http\Resources\Api\V1;

use App\Support\MediaUrl;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\TeamMember */
class TeamMemberResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'designation' => $this->designation,
            'biography' => $this->biography,
            'profile_image' => MediaUrl::resolve($this->profile_image),
            'is_owner' => (bool) $this->is_owner,
            'display_order' => $this->display_order,
        ];
    }
}
