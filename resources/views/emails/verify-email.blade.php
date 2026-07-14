<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Vérification de votre adresse email</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f3f4f6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f3f4f6; padding: 24px 0;">
        <tr>
            <td align="center">
                <table width="560" cellpadding="0" cellspacing="0" style="max-width: 560px; width: 100%;">
                    <!-- Logo -->
                    <tr>
                        <td align="center" style="padding-bottom: 24px;">
                            <span style="font-size: 28px; font-weight: 900; letter-spacing: -1px; color: #1e293b;">
                                Food<span style="color: #f59e0b;">Dash</span>
                            </span>
                        </td>
                    </tr>
                    <!-- Card -->
                    <tr>
                        <td style="background-color: #ffffff; border-radius: 16px; padding: 48px 40px; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
                            <h1 style="margin: 0 0 8px 0; font-size: 22px; color: #1e293b; font-weight: 700;">
                                Vérification de votre email
                            </h1>
                            <p style="margin: 0 0 24px 0; font-size: 14px; color: #6b7280; line-height: 1.6;">
                                Bonjour <strong style="color: #1e293b;">{{ $user->name }}</strong>,
                            </p>
                            <p style="margin: 0 0 24px 0; font-size: 14px; color: #6b7280; line-height: 1.6;">
                                Merci de vous être inscrit sur FoodDash ! Pour activer votre compte et commencer à profiter de nos services, veuillez confirmer votre adresse email en cliquant sur le bouton ci-dessous :
                            </p>
                            <table cellpadding="0" cellspacing="0" style="margin: 0 auto 32px auto;">
                                <tr>
                                    <td align="center" style="background-color: #f59e0b; border-radius: 10px; box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);">
                                        <a href="{{ $signedUrl }}"
                                           style="display: inline-block; padding: 14px 36px; font-size: 15px; font-weight: 700; color: #ffffff; text-decoration: none; letter-spacing: 0.3px;">
                                            Vérifier mon email
                                        </a>
                                    </td>
                                </tr>
                            </table>
                            <p style="margin: 0 0 24px 0; font-size: 13px; color: #9ca3af; line-height: 1.5; text-align: center;">
                                Ce lien expire dans 60 minutes.
                            </p>
                            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 0 0 24px 0;">
                            <p style="margin: 0 0 4px 0; font-size: 13px; color: #9ca3af; line-height: 1.5;">
                                Si vous n'avez pas créé de compte sur FoodDash, vous pouvez ignorer cet email.
                            </p>
                        </td>
                    </tr>
                    <!-- Footer -->
                    <tr>
                        <td align="center" style="padding-top: 24px;">
                            <p style="margin: 0; font-size: 12px; color: #9ca3af;">
                                &copy; {{ date('Y') }} FoodDash. Tous droits réservés.
                            </p>
                            <p style="margin: 4px 0 0 0; font-size: 11px; color: #d1d5db;">
                                Livraison de repas &mdash; Tunisie
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>