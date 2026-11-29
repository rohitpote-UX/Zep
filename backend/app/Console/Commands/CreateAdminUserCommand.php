<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

class CreateAdminUserCommand extends Command
{
    protected $signature = 'zep:create-admin
                            {--name= : Administrator full name}
                            {--email= : Administrator login email}
                            {--password= : Administrator password (prompted securely if omitted)}
                            {--role=super_admin : Role (super_admin, editor, viewer)}';

    protected $description = 'Create or update an authorized ZEP Construction Filament admin user.';

    public function handle(): int
    {
        $name = (string) ($this->option('name') ?: $this->ask('Administrator name'));
        $email = (string) ($this->option('email') ?: $this->ask('Administrator email'));
        $password = (string) ($this->option('password') ?: $this->secret('Administrator password (min 12 characters)'));
        $role = (string) $this->option('role');

        if (!in_array($role, [User::ROLE_SUPER_ADMIN, User::ROLE_EDITOR, User::ROLE_VIEWER], true)) {
            $this->error('Invalid role. Allowed: super_admin, editor, viewer.');
            return self::FAILURE;
        }

        if (strlen($password) < 12) {
            $this->error('Password must be at least 12 characters for admin security.');
            return self::FAILURE;
        }

        $user = User::query()->updateOrCreate(
            ['email' => strtolower(trim($email))],
            [
                'name' => trim($name),
                'password' => Hash::make($password),
                'role' => $role,
                'is_active' => true,
            ]
        );

        $this->info("Admin account ready: {$user->email} ({$user->role})");
        return self::SUCCESS;
    }
}
