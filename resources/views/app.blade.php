<!DOCTYPE html>
<html lang="fr" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FoodDash | Commandez vos plats préférés en Tunisie</title>
    <!-- Google Fonts: Inter -->
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    <style>
        body {
            font-family: 'Inter', sans-serif;
        }
        html.dark body {
            background-color: #0f172a;
            color: #e2e8f0;
        }
        .hero-gradient {
            background: radial-gradient(circle at top right, rgba(249, 115, 22, 0.08), transparent 50%),
                        radial-gradient(circle at bottom left, rgba(249, 115, 22, 0.03), transparent 50%);
        }
        .ambient-glow {
            background: radial-gradient(circle at 50% 50%, rgba(249, 115, 22, 0.05), transparent 60%);
        }
    </style>
</head>
<body class="min-h-screen flex flex-col selection:bg-brand-100 selection:text-brand-700">
    <div id="root" class="min-h-screen flex flex-col"></div>
</body>
</html>
