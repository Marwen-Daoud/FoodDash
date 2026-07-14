<?php

namespace App\Mail;

use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class VerifyEmailMail extends Mailable
{
    use Queueable, SerializesModels;

    public User $user;
    public string $signedUrl;

    public function __construct(User $user, string $signedUrl)
    {
        $this->user = $user;
        $this->signedUrl = $signedUrl;
    }

    public function build()
    {
        return $this->subject('Vérification de votre adresse email')
                    ->view('emails.verify-email');
    }
}