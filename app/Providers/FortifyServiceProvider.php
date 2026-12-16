<?php

namespace App\Providers;

use App\Actions\Fortify\CreateNewUser;
use App\Actions\Fortify\ResetUserPassword;
use App\Models\User;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use Laravel\Fortify\Fortify;

class FortifyServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureActions();
        $this->configureViews();
        $this->configureRateLimiting();
    }

    /**
     * Configure Fortify actions.
     */
    private function configureActions(): void
    {
        Fortify::createUsersUsing(CreateNewUser::class);
        Fortify::resetUserPasswordsUsing(ResetUserPassword::class);

        Fortify::authenticateUsing(function (Request $request) {
            $loginInput = $request->input('username') ?? $request->input('email');

            $user = User::where(function ($query) use ($loginInput) {
                    $query->where('username', $loginInput)
                          ->orWhere('email', $loginInput);
                })
                ->where('is_enabled', true)
                ->where('row_status', 'ACTIVE')
                ->first();

            if (! $user) {
                return null;
            }

            $authenticated = false;

            // 1. Cek format PBKDF2 lama (sha512:1456:salt:hash)
            if (str_contains($user->password, ':')) {
                if ($this->verifyLegacyPbkdf2($request->password, $user->password)) {
                    // Auto-upgrade ke Bcrypt Laravel
                    $user->password = Hash::make($request->password);
                    $authenticated = true;
                }
            }
            // 2. Cek format Bcrypt / Argon2id baru
            elseif (Hash::check($request->password, $user->password)) {
                $authenticated = true;
            }

            if ($authenticated) {
                $user->forceFill([
                    'lastlogin_on' => now(),
                    'lastlogin_from' => $request->ip(),
                ])->save();

                return $user;
            }

            return null;
        });
    }

    /**
     * Verifikasi format PBKDF2 lama: algorithm:iterations:salt:hash
     */
    private function verifyLegacyPbkdf2(string $password, string $goodHash): bool
    {
        $params = explode(':', $goodHash);
        if (count($params) < 4) {
            return false;
        }

        [$algorithm, $iterations, $salt, $storedHashBase64] = $params;

        $storedHashRaw = base64_decode($storedHashBase64, true);
        if ($storedHashRaw === false) {
            return false;
        }

        $calculatedHashRaw = hash_pbkdf2(
            $algorithm,
            $password,
            $salt,
            (int) $iterations,
            strlen($storedHashRaw),
            true
        );

        return hash_equals($storedHashRaw, $calculatedHashRaw);
    }

    /**
     * Configure Fortify views.
     */
    private function configureViews(): void
    {
        Fortify::loginView(fn (Request $request) => Inertia::render('auth/login', [
            'canResetPassword' => Features::enabled(Features::resetPasswords()),
            'status' => $request->session()->get('status'),
        ]));

        Fortify::registerView(fn () => Inertia::render('auth/register'));

        Fortify::resetPasswordView(fn (Request $request) => Inertia::render('auth/reset-password', [
            'email' => $request->query('email', $request->email),
            'token' => $request->route('token'),
            'passwordRules' => Password::defaults()->toPasswordRulesString(),
        ]));

        Fortify::requestPasswordResetLinkView(fn (Request $request) => Inertia::render('auth/forgot-password', [
            'status' => $request->session()->get('status'),
        ]));

        Fortify::twoFactorChallengeView(fn () => Inertia::render('auth/two-factor-challenge'));
    }

    /**
     * Configure rate limiting.
     */
    private function configureRateLimiting(): void
    {
        RateLimiter::for('two-factor', function (Request $request) {
            return Limit::perMinute(5)->by($request->session()->get('login.id'));
        });

        RateLimiter::for('login', function (Request $request) {
            $throttleKey = Str::transliterate(Str::lower($request->input(Fortify::username())).'|'.$request->ip());

            return Limit::perMinute(5)->by($throttleKey);
        });
    }
}
