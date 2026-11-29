<?php

namespace App\Filament\Widgets;

use App\Models\Enquiry;
use App\Models\Project;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class ProjectStatsOverviewWidget extends BaseWidget
{
    protected static ?int $sort = 1;

    protected function getStats(): array
    {
        return [
            Stat::make('Total Projects', Project::query()->count()),
            Stat::make('Completed Projects', Project::query()->where('status', Project::STATUS_COMPLETED)->count()),
            Stat::make('Ongoing Projects', Project::query()->where('status', Project::STATUS_ONGOING)->count()),
            Stat::make('Total Enquiries', Enquiry::query()->count()),
            Stat::make('New Enquiries', Enquiry::query()->where('status', Enquiry::STATUS_NEW)->count())
                ->color('warning'),
        ];
    }
}
