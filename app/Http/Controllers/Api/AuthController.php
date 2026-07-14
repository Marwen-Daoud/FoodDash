<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\ResetPasswordMail;
use App\Mail\VerifyEmailMail;
use App\Models\Restaurant;
use App\Models\User;
use Illuminate\Auth\Events\Verified;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * Register a new user and return a Sanctum token.
     */
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name'     => 'required|string|max:255',
            'email'    => 'required|string|email|max:255|unique:users',
            'phone'    => 'required|string|max:20',
            'address'  => 'required|string|max:500',
            'password' => 'required|string|min:8|confirmed',
            'role'     => 'sometimes|in:client,restaurant,livreur',
            'image' => 'nullable|string',
            'restaurant_name' => 'required_if:role,restaurant|string|max:255',
            'category' => 'required_if:role,restaurant|string|max:100',
            'cin'          => 'required_if:role,livreur|string|max:20|unique:users,cin',
            'vehicle_type' => 'required_if:role,livreur|string|max:100',
            'delivery_zone' => 'required_if:role,livreur|string|max:255',
        ]);

        $role = $validated['role'] ?? 'client';
        $isApproved = !in_array($role, ['restaurant', 'livreur']);

        $user = User::create([
            'name'          => $validated['name'],
            'email'         => $validated['email'],
            'phone'         => $validated['phone'],
            'address'       => $validated['address'],
            'cin'           => $validated['cin'] ?? null,
            'password'      => Hash::make(trim($validated['password'])),
            'role'          => $role,
            'is_approved'   => $isApproved,
            'vehicle_type'  => $validated['vehicle_type'] ?? null,
            'delivery_zone' => $validated['delivery_zone'] ?? null,
        ]);

        if ($user->role === 'restaurant') {
            Restaurant::create([
                'user_id' => $user->id,
                'name'    => $validated['restaurant_name'],
                'type'    => $validated['category'],
                'image'   => $validated['image'] ?? null,
                'is_open' => false,
            ]);
        }

        // Auto-verify locally unless AUTO_VERIFY_EMAIL=false in .env
        if (env('AUTO_VERIFY_EMAIL', true)) {
            $user->markEmailAsVerified();
        } else {
            $this->sendEmailVerification($user);
        }

        $messages = [
            'restaurant' => 'Restaurant enregistré. En attente de validation par l\'administrateur. Un email de vérification vous a été envoyé.',
            'livreur'    => 'Compte livreur enregistré. En attente de validation par l\'administrateur. Un email de vérification vous a été envoyé.',
        ];

        $response = [
            'message' => $messages[$user->role] ?? 'Compte créé avec succès.',
        ];

        // Return token for auto-verified users so they can login immediately
        if ($user->hasVerifiedEmail() && $user->is_approved) {
            $user->tokens()->where('name', 'auth_token')->delete();
            $token = $user->createToken('auth_token')->plainTextToken;
            $response['user'] = $user;
            $response['token'] = $token;
        }

        return response()->json($response, 201);
    }

    /**
     * Authenticate user and return a Sanctum token.
     */
    public function login(Request $request)
    {
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Les identifiants fournis sont incorrects.'],
            ]);
        }

        if (in_array($user->role, ['restaurant', 'livreur']) && !$user->is_approved) {
            $msg = $user->role === 'restaurant'
                ? 'Votre restaurant est en attente de validation. Veuillez contacter l\'administrateur.'
                : 'Votre compte livreur est en attente de validation. Veuillez contacter l\'administrateur.';
            throw ValidationException::withMessages([
                'email' => [$msg],
            ]);
        }

        $user->tokens()->where('name', 'auth_token')->delete();
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'user'  => $user,
            'token' => $token,
        ]);
    }

    /**
     * Request a password reset link or token.
     */
    public function forgotPassword(Request $request)
    {
        $request->validate(['email' => 'required|email']);

        $user = User::where('email', $request->email)->first();
        if (!$user) {
            return response()->json(['message' => 'Si ce compte existe, vous recevrez un email de réinitialisation sous peu.'], 200);
        }

        $token = Password::broker()->createToken($user);
        $message = 'Un email de réinitialisation a été envoyé à votre adresse.';
        $response = ['message' => $message];

        if (config('mail.default') === 'log' || app()->environment('local')) {
            $response['message'] = 'Un code de réinitialisation a été généré. Vérifiez vos logs ou utilisez le code ci-dessous.';
            $response['token'] = $token;
        }

        Mail::to($user)->send(new ResetPasswordMail($user, $token));

        return response()->json($response, 200);
    }

    /**
     * Reset a user's password using a reset token.
     */
    public function resetPassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'token' => 'required|string',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $status = Password::broker()->reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function (User $user, string $password) {
                $user->forceFill([
                    'password' => Hash::make($password),
                    'remember_token' => Str::random(60),
                ])->save();
            }
        );

        if ($status !== Password::PASSWORD_RESET) {
            return response()->json(['message' => 'Le jeton de réinitialisation est invalide ou expiré.'], 422);
        }

        return response()->json(['message' => 'Mot de passe réinitialisé avec succès.'], 200);
    }

    /**
     * Revoke the current token (logout).
     */
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Déconnecté avec succès.']);
    }

    /**
     * Return the authenticated user's data, including their restaurant if they have one.
     */
    public function me(Request $request)
    {
        return response()->json($request->user()->load('restaurant'));
    }

    /**
     * Update the authenticated user's profile (name, phone, address).
     */
    public function updateProfile(Request $request)
    {
        $validated = $request->validate([
            'name'    => 'sometimes|string|max:255',
            'phone'   => 'nullable|string|max:20',
            'address' => 'nullable|string|max:500',
                'pref_dark_mode' => 'sometimes|boolean',
        ]);

        $user = $request->user();
        $user->update($validated);

        return response()->json([
            'message' => 'Profil mis à jour avec succès.',
            'user'    => $user->load('restaurant'),
        ]);
    }

    /**
     * Verify email via signed URL.
     * GET /api/auth/verify-email/{id}/{hash}
     */
    public function verifyEmail(Request $request, $id, $hash)
    {
        $user = User::findOrFail($id);

        if (!URL::hasValidSignature($request)) {
            return response()->json(['message' => 'Lien de vérification invalide ou expiré.'], 403);
        }

        if (!hash_equals((string) $hash, sha1($user->getEmailForVerification()))) {
            return response()->json(['message' => 'Lien de vérification invalide.'], 403);
        }

        if ($user->hasVerifiedEmail()) {
            return response()->json(['message' => 'Email déjà vérifié.'], 200);
        }

        $user->markEmailAsVerified();
        event(new Verified($user));

        return response()->json(['message' => 'Email vérifié avec succès.'], 200);
    }

    /**
     * Resend the email verification link.
     * POST /api/auth/email/resend
     */
    public function resendVerification(Request $request)
    {
        $user = $request->user();

        if ($user->hasVerifiedEmail()) {
            return response()->json(['message' => 'Email déjà vérifié.'], 200);
        }

        $this->sendEmailVerification($user);

        return response()->json(['message' => 'Email de vérification renvoyé.']);
    }

    /**
     * Build and send the signed verification email.
     */
    private function sendEmailVerification(User $user): void
    {
        $signedUrl = URL::temporarySignedRoute(
            'verification.verify',
            now()->addMinutes(60),
            ['id' => $user->id, 'hash' => sha1($user->email)]
        );

        Mail::to($user)->send(new VerifyEmailMail($user, $signedUrl));
    }

    }
