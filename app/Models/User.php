<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Fortify\TwoFactorAuthenticatable;

#[Fillable([
    'username',
    'email',
    'password',
    'is_enabled',
    'lastlogin_from',
    'lastlogin_on',
    'row_status',
    'created_by',
])]
#[Hidden([
    'password',
    'remember_token',
    'two_factor_secret',
    'two_factor_recovery_codes',
])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable, TwoFactorAuthenticatable;

    protected $table = 'framework.users';
    protected $primaryKey = 'user_id';

    const CREATED_AT = 'created_on';
    const UPDATED_AT = 'lastupdate_on';

      // Wajib ada agar Inertia otomatis mengirim properti 'name' ke React
    protected $appends = ['name'];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'is_enabled' => 'boolean',
            'lastlogin_on' => 'datetime',
            'configs' => 'array',
            'properties' => 'array',
            'audit_trails' => 'array',
            'email_verified_at' => 'datetime',
            'two_factor_confirmed_at' => 'datetime',
        ];
    }

    public function getNameAttribute(): string
    {
        return $this->username ?? '';
    }
}
