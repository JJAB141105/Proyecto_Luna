> Este arhivo se utilizara unicamente para hacer de puente para Opencode 

> MAQUETA DEL REGISTRO

<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Sign Up - AutoPart Pro</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "primary-fixed-dim": "#bec6e0",
                    "primary-container": "#131b2e",
                    "on-error-container": "#93000a",
                    "on-tertiary-fixed": "#0d1c2f",
                    "surface-dim": "#cbdbf5",
                    "secondary-fixed-dim": "#ffb599",
                    "tertiary": "#000000",
                    "on-secondary-container": "#571a00",
                    "on-primary-container": "#7c839b",
                    "tertiary-container": "#0d1c2f",
                    "on-primary-fixed-variant": "#3f465c",
                    "surface-container-high": "#dce9ff",
                    "on-tertiary-container": "#76859b",
                    "inverse-on-surface": "#eaf1ff",
                    "surface-container": "#e5eeff",
                    "on-primary-fixed": "#131b2e",
                    "primary-fixed": "#dae2fd",
                    "on-background": "#0b1c30",
                    "surface-variant": "#d3e4fe",
                    "surface-tint": "#565e74",
                    "background": "#f8f9ff",
                    "on-secondary-fixed": "#370e00",
                    "error": "#ba1a1a",
                    "error-container": "#ffdad6",
                    "secondary": "#a73a00",
                    "surface-container-highest": "#d3e4fe",
                    "surface-container-low": "#eff4ff",
                    "on-surface": "#0b1c30",
                    "outline": "#76777d",
                    "secondary-fixed": "#ffdbce",
                    "tertiary-fixed-dim": "#b9c7e0",
                    "inverse-surface": "#213145",
                    "on-primary": "#ffffff",
                    "inverse-primary": "#bec6e0",
                    "surface-bright": "#f8f9ff",
                    "on-secondary-fixed-variant": "#7f2b00",
                    "on-surface-variant": "#45464d",
                    "tertiary-fixed": "#d5e3fd",
                    "on-error": "#ffffff",
                    "on-secondary": "#ffffff",
                    "outline-variant": "#c6c6cd",
                    "surface-container-lowest": "#ffffff",
                    "primary": "#000000",
                    "secondary-container": "#fd651e",
                    "surface": "#f8f9ff",
                    "on-tertiary": "#ffffff",
                    "on-tertiary-fixed-variant": "#3a485c"
            },
            "borderRadius": {
                    "DEFAULT": "0.25rem",
                    "lg": "0.5rem",
                    "xl": "0.75rem",
                    "full": "9999px"
            },
            "spacing": {
                    "lg": "40px",
                    "gutter": "24px",
                    "margin": "32px",
                    "xs": "8px",
                    "sm": "16px",
                    "base": "4px",
                    "xl": "64px",
                    "md": "24px"
            },
            "fontFamily": {
                    "h3": ["Inter"],
                    "h1": ["Inter"],
                    "label-bold": ["Inter"],
                    "body-md": ["Inter"],
                    "body-lg": ["Inter"],
                    "price": ["Inter"],
                    "body-sm": ["Inter"],
                    "h2": ["Inter"]
            },
            "fontSize": {
                    "h3": ["24px", {"lineHeight": "1.3", "fontWeight": "600"}],
                    "h1": ["48px", {"lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                    "label-bold": ["14px", {"lineHeight": "1", "fontWeight": "600"}],
                    "body-md": ["16px", {"lineHeight": "1.5", "fontWeight": "400"}],
                    "body-lg": ["18px", {"lineHeight": "1.6", "fontWeight": "400"}],
                    "price": ["20px", {"lineHeight": "1", "fontWeight": "700"}],
                    "body-sm": ["14px", {"lineHeight": "1.5", "fontWeight": "400"}],
                    "h2": ["36px", {"lineHeight": "1.2", "letterSpacing": "-0.01em", "fontWeight": "700"}]
            }
          }
        }
      }
    </script>
<style>
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
    </style>
</head>
<body class="bg-background text-on-background min-h-screen font-body-md antialiased flex flex-col md:flex-row">
<!-- Left/Top Section: Contextual Branding Image -->
<div class="hidden md:flex md:w-1/2 lg:w-5/12 bg-surface-container-high relative flex-col justify-between p-lg overflow-hidden">
<div class="relative z-10 flex items-center gap-xs">
<span class="material-symbols-outlined text-h3 text-secondary-container" style="font-variation-settings: 'FILL' 1;">precision_manufacturing</span>
<span class="font-h3 text-h3 text-on-surface">AutoPart Pro</span>
</div>
<div class="relative z-10 mt-auto mb-xl max-w-sm">
<h1 class="font-h2 text-h2 text-on-surface mb-sm">Source With Certainty.</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant">Join the preferred network for mechanics and enthusiasts seeking OEM quality parts with unparalleled precision.</p>
</div>
<!-- Abstract structural background representation -->
<div class="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-secondary-fixed-dim via-transparent to-transparent"></div>
<img alt="high quality close up of a pristine modern car engine bay with spotless metal components under bright studio lighting professional automotive photography" class="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30 object-right" data-alt="high quality close up of a pristine modern car engine bay with spotless metal components under bright studio lighting professional automotive photography" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkG8tLphShaRjp4VEzsCL4zxxTAFwJkXEqVun24Pan-2FmVpmLZaG3YnMJliah6gNrP7c3gkECwCs8IyWLyzCkpRhpeWpt0KY0Ns6vTpDHgEndstKUCwTskNo8OqO3xetDkjlONkS9ML7a46A14pKSYQIXl0IzFIBRsSnMF3JesYUDYHMpvDGJUVSZd8avcZT5xsovDLsepZmn6tPVndUYIv61fJu-YZ7Iqq6MR2AhWLKLa-shEWMBUxfHyvzJxPHMvoj9gnpoSKU"/>
</div>
<!-- Right/Bottom Section: Sign Up Form Canvas -->
<main class="flex-1 flex flex-col justify-center items-center p-gutter md:p-lg bg-surface relative">
<div class="w-full max-w-[440px] flex flex-col">
<!-- Mobile Logo -->
<div class="md:hidden flex items-center gap-xs mb-lg">
<span class="material-symbols-outlined text-h3 text-secondary-container" style="font-variation-settings: 'FILL' 1;">precision_manufacturing</span>
<span class="font-h3 text-h3 text-on-surface">AutoPart Pro</span>
</div>
<div class="mb-lg">
<h2 class="font-h2 text-h2 text-on-surface mb-xs">Create Account</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Enter your details to access professional-grade sourcing.</p>
</div>
<form action="#" class="flex flex-col gap-sm" method="POST">
<div>
<label class="block font-label-bold text-label-bold text-on-surface mb-base" for="fullName">Full Name</label>
<div class="relative">
<div class="absolute inset-y-0 left-0 pl-sm flex items-center pointer-events-none">
<span class="material-symbols-outlined text-outline">person</span>
</div>
<input class="w-full pl-[44px] pr-sm py-sm bg-surface-container-lowest border border-outline rounded text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-shadow" id="fullName" name="fullName" placeholder="Jane Doe" required="" type="text"/>
</div>
</div>
<div>
<label class="block font-label-bold text-label-bold text-on-surface mb-base" for="email">Email Address</label>
<div class="relative">
<div class="absolute inset-y-0 left-0 pl-sm flex items-center pointer-events-none">
<span class="material-symbols-outlined text-outline">mail</span>
</div>
<input class="w-full pl-[44px] pr-sm py-sm bg-surface-container-lowest border border-outline rounded text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-shadow" id="email" name="email" placeholder="mechanic@example.com" required="" type="email"/>
</div>
</div>
<div>
<label class="block font-label-bold text-label-bold text-on-surface mb-base" for="phone">Phone Number</label>
<div class="relative">
<div class="absolute inset-y-0 left-0 pl-sm flex items-center pointer-events-none">
<span class="material-symbols-outlined text-outline">call</span>
</div>
<input class="w-full pl-[44px] pr-sm py-sm bg-surface-container-lowest border border-outline rounded text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-shadow" id="phone" name="phone" placeholder="+1 (555) 000-0000" required="" type="tel"/>
</div>
</div>
<div>
<label class="block font-label-bold text-label-bold text-on-surface mb-base" for="password">Password</label>
<div class="relative">
<div class="absolute inset-y-0 left-0 pl-sm flex items-center pointer-events-none">
<span class="material-symbols-outlined text-outline">lock</span>
</div>
<input class="w-full pl-[44px] pr-sm py-sm bg-surface-container-lowest border border-outline rounded text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-shadow" id="password" name="password" placeholder="••••••••" required="" type="password"/>
</div>
</div>
<div class="mt-xs flex items-start gap-sm">
<div class="flex items-center h-5 mt-0.5">
<input class="h-4 w-4 rounded border-outline text-secondary-container focus:ring-secondary-container focus:ring-2 bg-surface-container-lowest cursor-pointer transition-colors" id="terms" name="terms" required="" type="checkbox"/>
</div>
<div class="text-sm">
<label class="font-body-sm text-body-sm text-on-surface-variant cursor-pointer" for="terms">
                            I agree to the <a class="text-secondary-container font-medium hover:underline transition-all" href="#">Terms of Service</a> and <a class="text-secondary-container font-medium hover:underline transition-all" href="#">Privacy Policy</a>.
                        </label>
</div>
</div>
<button class="mt-md w-full flex justify-center items-center py-sm px-gutter border border-transparent rounded-lg bg-secondary-container text-on-secondary-container font-label-bold text-label-bold hover:bg-secondary hover:text-on-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary-container shadow-sm hover:shadow transition-all active:scale-[0.98]" type="submit">
                    Create Account
                </button>
</form>
<div class="mt-lg text-center">
<p class="font-body-md text-body-md text-on-surface-variant">
                    Already have an account? 
                    <a class="font-label-bold text-label-bold text-secondary-container hover:text-secondary hover:underline transition-colors" href="#">Log in here</a>
</p>
</div>
</div>
</main>
</body></html>

> MAQUETA DEL LOGIN

<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Login - AutoPart Pro</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
    </style>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "primary-fixed-dim": "#bec6e0",
                        "primary-container": "#131b2e",
                        "on-error-container": "#93000a",
                        "on-tertiary-fixed": "#0d1c2f",
                        "surface-dim": "#cbdbf5",
                        "secondary-fixed-dim": "#ffb599",
                        "tertiary": "#000000",
                        "on-secondary-container": "#571a00",
                        "on-primary-container": "#7c839b",
                        "tertiary-container": "#0d1c2f",
                        "on-primary-fixed-variant": "#3f465c",
                        "surface-container-high": "#dce9ff",
                        "on-tertiary-container": "#76859b",
                        "inverse-on-surface": "#eaf1ff",
                        "surface-container": "#e5eeff",
                        "on-primary-fixed": "#131b2e",
                        "primary-fixed": "#dae2fd",
                        "on-background": "#0b1c30",
                        "surface-variant": "#d3e4fe",
                        "surface-tint": "#565e74",
                        "background": "#f8f9ff",
                        "on-secondary-fixed": "#370e00",
                        "error": "#ba1a1a",
                        "error-container": "#ffdad6",
                        "secondary": "#a73a00",
                        "surface-container-highest": "#d3e4fe",
                        "surface-container-low": "#eff4ff",
                        "on-surface": "#0b1c30",
                        "outline": "#76777d",
                        "secondary-fixed": "#ffdbce",
                        "tertiary-fixed-dim": "#b9c7e0",
                        "inverse-surface": "#213145",
                        "on-primary": "#ffffff",
                        "inverse-primary": "#bec6e0",
                        "surface-bright": "#f8f9ff",
                        "on-secondary-fixed-variant": "#7f2b00",
                        "on-surface-variant": "#45464d",
                        "tertiary-fixed": "#d5e3fd",
                        "on-error": "#ffffff",
                        "on-secondary": "#ffffff",
                        "outline-variant": "#c6c6cd",
                        "surface-container-lowest": "#ffffff",
                        "primary": "#000000",
                        "secondary-container": "#fd651e",
                        "surface": "#f8f9ff",
                        "on-tertiary": "#ffffff",
                        "on-tertiary-fixed-variant": "#3a485c"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "lg": "40px",
                        "gutter": "24px",
                        "margin": "32px",
                        "xs": "8px",
                        "sm": "16px",
                        "base": "4px",
                        "xl": "64px",
                        "md": "24px"
                    },
                    "fontFamily": {
                        "h3": ["Inter"],
                        "h1": ["Inter"],
                        "label-bold": ["Inter"],
                        "body-md": ["Inter"],
                        "body-lg": ["Inter"],
                        "price": ["Inter"],
                        "body-sm": ["Inter"],
                        "h2": ["Inter"]
                    },
                    "fontSize": {
                        "h3": ["24px", { "lineHeight": "1.3", "fontWeight": "600" }],
                        "h1": ["48px", { "lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "label-bold": ["14px", { "lineHeight": "1", "fontWeight": "600" }],
                        "body-md": ["16px", { "lineHeight": "1.5", "fontWeight": "400" }],
                        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
                        "price": ["20px", { "lineHeight": "1", "fontWeight": "700" }],
                        "body-sm": ["14px", { "lineHeight": "1.5", "fontWeight": "400" }],
                        "h2": ["36px", { "lineHeight": "1.2", "letterSpacing": "-0.01em", "fontWeight": "700" }]
                    }
                }
            }
        }
    </script>
</head>
<body class="bg-background min-h-screen flex items-center justify-center relative overflow-hidden">
<div class="absolute inset-0 z-0 bg-cover bg-center opacity-30 mix-blend-multiply" data-alt="abstract close up of a sleek modern luxury car interior with smooth metallic curves and soft diffuse ambient lighting" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAH8oCH76EZZ4VqQA2F10zcscUke3nWgP6HKI5mvdrfc-FothfTwL5RSKW6Pj0wss0iN2MGf0e6tBQsEfpP1V0bDnC1xHu5VyOnj0-HXzPScmRz9AR-6k-F-GiXmi-JbWBxO3efEVRRmUQrVvqmJYZaTE98UFIPSZRqMPmymNv0IEMl9t0jfNyd3wioxInlGHn_grlWP1Bqh77UX_BIyIkEducMOPKYuPB8mL_8GVAzXpB5XSHUqD9e30mVE1iL49WL9E83b39S8rI');">
</div>
<div class="absolute inset-0 z-0 bg-gradient-to-br from-surface-bright/90 to-surface-container-high/90"></div>
<div class="w-full max-w-[440px] px-sm z-10 relative">
<div class="mb-lg text-center">
<h1 class="font-h3 text-h3 text-on-surface tracking-tight flex items-center justify-center gap-xs">
<span class="material-symbols-outlined text-secondary-container" style="font-variation-settings: 'FILL' 1;">precision_manufacturing</span>
                AutoPart Pro
            </h1>
</div>
<div class="bg-surface-container-lowest rounded-xl shadow-[0_4px_40px_-4px_rgba(0,0,0,0.05)] border border-outline-variant/30 p-lg">
<div class="mb-md text-center">
<h2 class="font-h2 text-h2 text-on-surface mb-xs">Welcome Back</h2>
<p class="font-body-sm text-body-sm text-on-surface-variant">Log in to manage your garage and orders.</p>
</div>
<form class="space-y-md">
<div class="space-y-xs">
<label class="block font-label-bold text-label-bold text-on-surface" for="email">Email Address</label>
<div class="relative">
<div class="absolute inset-y-0 left-0 pl-sm flex items-center pointer-events-none text-outline">
<span class="material-symbols-outlined text-[20px]">mail</span>
</div>
<input class="w-full pl-[44px] pr-sm py-sm bg-surface-bright border border-outline rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary font-body-md text-body-md text-on-surface transition-colors" id="email" name="email" placeholder="mechanic@garage.com" required="" type="email"/>
</div>
</div>
<div class="space-y-xs">
<label class="block font-label-bold text-label-bold text-on-surface" for="password">Password</label>
<div class="relative">
<div class="absolute inset-y-0 left-0 pl-sm flex items-center pointer-events-none text-outline">
<span class="material-symbols-outlined text-[20px]">lock</span>
</div>
<input class="w-full pl-[44px] pr-sm py-sm bg-surface-bright border border-outline rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary font-body-md text-body-md text-on-surface transition-colors" id="password" name="password" placeholder="••••••••" required="" type="password"/>
</div>
</div>
<div class="flex items-center justify-between pt-xs">
<div class="flex items-center">
<input class="h-4 w-4 rounded border-outline text-primary focus:ring-primary cursor-pointer" id="remember-me" name="remember-me" type="checkbox"/>
<label class="ml-xs block font-body-sm text-body-sm text-on-surface-variant cursor-pointer" for="remember-me">
                            Remember me
                        </label>
</div>
<div class="text-sm">
<a class="font-label-bold text-label-bold text-secondary-container hover:text-secondary transition-colors" href="#">
                            Forgot password?
                        </a>
</div>
</div>
<button class="w-full flex justify-center py-sm px-md border border-transparent rounded bg-secondary-container text-on-primary font-label-bold text-label-bold shadow-sm hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary-container transition-all active:scale-[0.98]" type="submit">
                    Log In
                </button>
</form>
<div class="mt-lg border-t border-outline-variant pt-lg text-center">
<p class="font-body-sm text-body-sm text-on-surface-variant">
                    Don't have an account? 
                    <a class="font-label-bold text-label-bold text-tertiary-container hover:underline ml-base" href="#">
                        Sign up for free
                    </a>
</p>
</div>
</div>
</div>
</body></html>