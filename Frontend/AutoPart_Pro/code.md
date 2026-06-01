> Este arhivo se utilizara unicamente para hacer de puente para Opencode 

> MAQUETA DE LA PAGINA DE INICIO

<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>AutoPrecision - Search Results</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "on-secondary": "#ffffff",
                    "surface-container-lowest": "#ffffff",
                    "on-tertiary": "#ffffff",
                    "inverse-on-surface": "#eaf1ff",
                    "tertiary-container": "#0d1c2f",
                    "secondary-container": "#fd651e",
                    "on-surface": "#0b1c30",
                    "on-surface-variant": "#45464d",
                    "on-primary-fixed-variant": "#3f465c",
                    "surface-dim": "#cbdbf5",
                    "on-tertiary-container": "#76859b",
                    "surface-tint": "#565e74",
                    "outline": "#76777d",
                    "on-tertiary-fixed-variant": "#3a485c",
                    "surface-container": "#e5eeff",
                    "surface-variant": "#d3e4fe",
                    "tertiary-fixed": "#d5e3fd",
                    "secondary-fixed": "#ffdbce",
                    "on-primary-container": "#7c839b",
                    "on-secondary-fixed-variant": "#7f2b00",
                    "surface-container-low": "#eff4ff",
                    "background": "#f8f9ff",
                    "on-primary": "#ffffff",
                    "secondary": "#a73a00",
                    "surface": "#f8f9ff",
                    "tertiary": "#000000",
                    "on-secondary-fixed": "#370e00",
                    "on-primary-fixed": "#131b2e",
                    "on-error": "#ffffff",
                    "primary-fixed-dim": "#bec6e0",
                    "on-tertiary-fixed": "#0d1c2f",
                    "on-background": "#0b1c30",
                    "surface-bright": "#f8f9ff",
                    "surface-container-highest": "#d3e4fe",
                    "inverse-primary": "#bec6e0",
                    "tertiary-fixed-dim": "#b9c7e0",
                    "secondary-fixed-dim": "#ffb599",
                    "outline-variant": "#c6c6cd",
                    "error-container": "#ffdad6",
                    "on-secondary-container": "#571a00",
                    "error": "#ba1a1a",
                    "inverse-surface": "#213145",
                    "primary-fixed": "#dae2fd",
                    "primary": "#000000",
                    "primary-container": "#131b2e",
                    "on-error-container": "#93000a",
                    "surface-container-high": "#dce9ff"
            },
            "borderRadius": {
                    "DEFAULT": "0.25rem",
                    "lg": "0.5rem",
                    "xl": "0.75rem",
                    "full": "9999px"
            },
            "spacing": {
                    "base": "4px",
                    "xs": "8px",
                    "margin": "32px",
                    "xl": "64px",
                    "lg": "40px",
                    "gutter": "24px",
                    "md": "24px",
                    "sm": "16px"
            },
            "fontFamily": {
                    "price": [
                            "Inter"
                    ],
                    "body-sm": [
                            "Inter"
                    ],
                    "body-md": [
                            "Inter"
                    ],
                    "h1": [
                            "Inter"
                    ],
                    "h2": [
                            "Inter"
                    ],
                    "h3": [
                            "Inter"
                    ],
                    "label-bold": [
                            "Inter"
                    ],
                    "body-lg": [
                            "Inter"
                    ]
            },
            "fontSize": {
                    "price": [
                            "20px",
                            {
                                    "lineHeight": "1",
                                    "fontWeight": "700"
                            }
                    ],
                    "body-sm": [
                            "14px",
                            {
                                    "lineHeight": "1.5",
                                    "fontWeight": "400"
                            }
                    ],
                    "body-md": [
                            "16px",
                            {
                                    "lineHeight": "1.5",
                                    "fontWeight": "400"
                            }
                    ],
                    "h1": [
                            "48px",
                            {
                                    "lineHeight": "1.2",
                                    "letterSpacing": "-0.02em",
                                    "fontWeight": "700"
                            }
                    ],
                    "h2": [
                            "36px",
                            {
                                    "lineHeight": "1.2",
                                    "letterSpacing": "-0.01em",
                                    "fontWeight": "700"
                            }
                    ],
                    "h3": [
                            "24px",
                            {
                                    "lineHeight": "1.3",
                                    "fontWeight": "600"
                            }
                    ],
                    "label-bold": [
                            "14px",
                            {
                                    "lineHeight": "1",
                                    "fontWeight": "600"
                            }
                    ],
                    "body-lg": [
                            "18px",
                            {
                                    "lineHeight": "1.6",
                                    "fontWeight": "400"
                            }
                    ]
            }
    },
        },
      }
    </script>
</head>
<body class="bg-background text-on-background antialiased font-body-md">
<!-- TopNavBar -->
<header class="bg-white dark:bg-slate-900 font-inter antialiased text-sm font-medium docked full-width top-0 border-b border-b border-slate-200 dark:border-slate-800 shadow-sm sticky top-0 z-50 flex items-center justify-between w-full px-8 h-20 max-w-[1440px] mx-auto">
<div class="flex items-center gap-8">
<a class="text-2xl font-black tracking-tighter text-slate-900 dark:text-white" href="#">AutoPrecision</a>
<nav class="hidden md:flex items-center gap-6">
<a class="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 py-2 px-3 rounded-DEFAULT" href="#">Engine</a>
<a class="text-orange-600 dark:text-orange-500 border-b-2 border-orange-600 pb-1 py-2 px-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200" href="#">Brakes</a>
<a class="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 py-2 px-3 rounded-DEFAULT" href="#">Suspension</a>
<a class="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 py-2 px-3 rounded-DEFAULT" href="#">Transmission</a>
<a class="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 py-2 px-3 rounded-DEFAULT" href="#">Electrical</a>
<a class="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 py-2 px-3 rounded-DEFAULT" href="#">Accessories</a>
</nav>
</div>
<div class="flex items-center gap-4">
<div class="relative hidden lg:block">
<input class="w-64 pl-10 pr-4 py-2 bg-surface-container border border-outline-variant rounded-full text-body-sm font-body-sm focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-shadow" placeholder="Search by Part Name or SKU..." type="text"/>
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">search</span>
</div>
<button class="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 rounded-full flex items-center justify-center">
<span class="material-symbols-outlined">directions_car</span>
</button>
<button class="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 rounded-full flex items-center justify-center">
<span class="material-symbols-outlined">person</span>
</button>
<button class="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 rounded-full flex items-center justify-center relative">
<span class="material-symbols-outlined">shopping_cart</span>
<span class="absolute top-1 right-1 w-2 h-2 bg-secondary rounded-full"></span>
</button>
</div>
</header>
<!-- Main Content Layout -->
<main class="max-w-[1440px] mx-auto px-8 py-margin flex flex-col md:flex-row gap-gutter">
<!-- Sidebar Filters -->
<aside class="w-full md:w-64 flex-shrink-0 flex flex-col gap-sm">
<div class="mb-sm">
<nav class="flex text-body-sm font-body-sm text-on-surface-variant items-center gap-xs">
<a class="hover:text-primary transition-colors" href="#">Home</a>
<span class="material-symbols-outlined text-[16px]">chevron_right</span>
<a class="hover:text-primary transition-colors" href="#">Search</a>
<span class="material-symbols-outlined text-[16px]">chevron_right</span>
<span class="text-on-surface font-label-bold">Brakes</span>
</nav>
<h1 class="font-h2 text-h2 text-on-surface mt-xs">Brakes &amp; Rotors</h1>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-base">Showing 1-12 of 145 results</p>
</div>
<div class="bg-surface-container-lowest rounded-lg border border-outline-variant p-sm flex flex-col gap-md shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
<!-- Category Filter -->
<div>
<h3 class="font-label-bold text-label-bold text-on-surface mb-xs flex justify-between items-center cursor-pointer">
                        Category
                        <span class="material-symbols-outlined text-[20px]">expand_less</span>
</h3>
<div class="flex flex-col gap-base">
<label class="flex items-center gap-xs cursor-pointer group">
<input checked="" class="rounded-DEFAULT border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
<span class="font-body-sm text-body-sm text-on-surface group-hover:text-primary transition-colors">Brake Pads</span>
</label>
<label class="flex items-center gap-xs cursor-pointer group">
<input checked="" class="rounded-DEFAULT border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
<span class="font-body-sm text-body-sm text-on-surface group-hover:text-primary transition-colors">Rotors</span>
</label>
<label class="flex items-center gap-xs cursor-pointer group">
<input class="rounded-DEFAULT border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
<span class="font-body-sm text-body-sm text-on-surface group-hover:text-primary transition-colors">Calipers</span>
</label>
<label class="flex items-center gap-xs cursor-pointer group">
<input class="rounded-DEFAULT border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
<span class="font-body-sm text-body-sm text-on-surface group-hover:text-primary transition-colors">Brake Lines</span>
</label>
</div>
</div>
<hr class="border-outline-variant"/>
<!-- Brand Filter -->
<div>
<h3 class="font-label-bold text-label-bold text-on-surface mb-xs flex justify-between items-center cursor-pointer">
                        Brand
                        <span class="material-symbols-outlined text-[20px]">expand_less</span>
</h3>
<div class="flex flex-col gap-base">
<label class="flex items-center gap-xs cursor-pointer group">
<input class="rounded-DEFAULT border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
<span class="font-body-sm text-body-sm text-on-surface group-hover:text-primary transition-colors">Brembo</span>
</label>
<label class="flex items-center gap-xs cursor-pointer group">
<input class="rounded-DEFAULT border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
<span class="font-body-sm text-body-sm text-on-surface group-hover:text-primary transition-colors">StopTech</span>
</label>
<label class="flex items-center gap-xs cursor-pointer group">
<input class="rounded-DEFAULT border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
<span class="font-body-sm text-body-sm text-on-surface group-hover:text-primary transition-colors">EBC Brakes</span>
</label>
<label class="flex items-center gap-xs cursor-pointer group">
<input class="rounded-DEFAULT border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
<span class="font-body-sm text-body-sm text-on-surface group-hover:text-primary transition-colors">Power Stop</span>
</label>
</div>
</div>
<hr class="border-outline-variant"/>
<!-- Price Range -->
<div>
<h3 class="font-label-bold text-label-bold text-on-surface mb-xs flex justify-between items-center cursor-pointer">
                        Price Range
                        <span class="material-symbols-outlined text-[20px]">expand_less</span>
</h3>
<div class="flex items-center gap-xs mt-xs">
<div class="relative w-full">
<span class="absolute left-2 top-1/2 -translate-y-1/2 text-on-surface-variant font-body-sm">$</span>
<input class="w-full pl-6 pr-2 py-1 bg-white border border-outline-variant rounded-DEFAULT text-body-sm font-body-sm focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container" placeholder="Min" type="number"/>
</div>
<span class="text-on-surface-variant">-</span>
<div class="relative w-full">
<span class="absolute left-2 top-1/2 -translate-y-1/2 text-on-surface-variant font-body-sm">$</span>
<input class="w-full pl-6 pr-2 py-1 bg-white border border-outline-variant rounded-DEFAULT text-body-sm font-body-sm focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container" placeholder="Max" type="number"/>
</div>
</div>
</div>
<hr class="border-outline-variant"/>
<!-- Condition -->
<div>
<h3 class="font-label-bold text-label-bold text-on-surface mb-xs flex justify-between items-center cursor-pointer">
                        Condition
                        <span class="material-symbols-outlined text-[20px]">expand_more</span>
</h3>
<div class="flex flex-col gap-base hidden">
<!-- Content hidden for example -->
</div>
</div>
<hr class="border-outline-variant"/>
<!-- Rating -->
<div>
<h3 class="font-label-bold text-label-bold text-on-surface mb-xs flex justify-between items-center cursor-pointer">
                        Star Rating
                        <span class="material-symbols-outlined text-[20px]">expand_less</span>
</h3>
<div class="flex flex-col gap-base">
<label class="flex items-center gap-xs cursor-pointer group">
<input class="border-outline-variant text-primary focus:ring-primary w-4 h-4" name="rating" type="radio"/>
<div class="flex items-center text-secondary">
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px] text-outline-variant" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
<span class="font-body-sm text-body-sm text-on-surface-variant ml-xs">&amp; Up</span>
</label>
<label class="flex items-center gap-xs cursor-pointer group">
<input class="border-outline-variant text-primary focus:ring-primary w-4 h-4" name="rating" type="radio"/>
<div class="flex items-center text-secondary">
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px] text-outline-variant" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px] text-outline-variant" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
<span class="font-body-sm text-body-sm text-on-surface-variant ml-xs">&amp; Up</span>
</label>
</div>
</div>
<button class="w-full py-2 px-4 bg-surface-container-high text-primary font-label-bold text-label-bold rounded-DEFAULT hover:bg-surface-variant transition-colors mt-xs">
                    Clear Filters
                </button>
</div>
</aside>
<!-- Product Grid -->
<div class="flex-1">
<div class="flex justify-between items-center mb-sm">
<div class="flex gap-2">
<span class="inline-flex items-center px-3 py-1 rounded-full bg-surface-container text-primary font-body-sm text-body-sm text-[12px]">
                        Brake Pads
                        <button class="ml-2 hover:text-secondary"><span class="material-symbols-outlined text-[14px]">close</span></button>
</span>
<span class="inline-flex items-center px-3 py-1 rounded-full bg-surface-container text-primary font-body-sm text-body-sm text-[12px]">
                        Rotors
                        <button class="ml-2 hover:text-secondary"><span class="material-symbols-outlined text-[14px]">close</span></button>
</span>
</div>
<div class="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
<span>Sort by:</span>
<select class="bg-surface-container-lowest border border-outline-variant rounded-DEFAULT px-2 py-1 focus:ring-1 focus:ring-primary-container focus:outline-none">
<option>Recommended</option>
<option>Price: Low to High</option>
<option>Price: High to Low</option>
<option>Top Rated</option>
</select>
</div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
<!-- Product Card 1 -->
<div class="bg-surface-container-lowest rounded-lg border border-outline-variant overflow-hidden group hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:border-primary-container transition-all duration-300 flex flex-col relative">
<div class="absolute top-2 left-2 z-10 bg-surface-container-lowest/90 backdrop-blur-sm px-2 py-1 rounded-DEFAULT border border-outline-variant text-[10px] font-label-bold text-on-surface uppercase tracking-wider flex items-center gap-1">
<span class="material-symbols-outlined text-[12px] text-green-600">check_circle</span>
                        Fits Your 2022 Ford F-150
                    </div>
<div class="h-48 bg-white relative p-4 flex items-center justify-center border-b border-outline-variant/50">
<img alt="High performance ventilated brake rotor on clean white background with studio lighting" class="object-contain h-full w-full group-hover:scale-105 transition-transform duration-500" data-alt="High performance ventilated brake rotor on clean white background with studio lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXhXUzzCf6MjWXdBLpb28k9v709IOuY2eP-FapKRjUJyE9NcaU52ZaJ9C7DCjgcYM6MFRkbvy7ezzAmWN5iRur-n0nVi3_4tL2gGvn0iq8kKD8rgPZv6Nq6771Oy1UKmFHtH_D5zjg26hEUhXJ9W5yxh0lOxgkhZsikIoBFeRHHVEOl6-0UKeN1Oewh7FdJrnVoTw_ZMjaLOIHxX82HdAAo9iIFA0X4_QWccDuH-KG7UPbaZxMGie_8RFlQRYXAv5ej4kDGXr357M"/>
</div>
<div class="p-sm flex flex-col flex-1">
<span class="text-xs font-label-bold text-on-surface-variant uppercase tracking-wider mb-1">Brembo</span>
<h3 class="font-label-bold text-label-bold text-on-surface line-clamp-2 mb-xs group-hover:text-secondary transition-colors">Premium Ceramic Brake Pad &amp; Drilled Rotor Kit</h3>
<p class="font-body-sm text-body-sm text-on-surface-variant text-[12px] mb-xs">SKU: BR-9984-Z</p>
<div class="flex items-center gap-1 mb-md">
<div class="flex text-secondary">
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star_half</span>
</div>
<span class="font-body-sm text-body-sm text-on-surface-variant text-[12px] ml-1">(128)</span>
</div>
<div class="mt-auto flex items-end justify-between">
<span class="font-price text-price text-on-surface">$245.99</span>
<button class="bg-secondary text-white p-2 rounded-DEFAULT hover:bg-secondary-container transition-colors flex items-center justify-center shadow-sm">
<span class="material-symbols-outlined text-[20px]">add_shopping_cart</span>
</button>
</div>
</div>
</div>
<!-- Product Card 2 -->
<div class="bg-surface-container-lowest rounded-lg border border-outline-variant overflow-hidden group hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:border-primary-container transition-all duration-300 flex flex-col relative">
<div class="h-48 bg-white relative p-4 flex items-center justify-center border-b border-outline-variant/50">
<img alt="Set of premium ceramic brake pads shown on clean white surface with soft studio lighting" class="object-contain h-full w-full group-hover:scale-105 transition-transform duration-500" data-alt="Set of premium ceramic brake pads shown on clean white surface with soft studio lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLA9i7yZbi39lTdB15nT5FZJavFrNNO6zWqP0JjMgrQQ2OZuFwkqF4w57YUatpgMLo3rgJdPvI0FGn6b2ymjdqeif0my_rG0ehwW2izNMiljQnxqkKyVzdxUA71Xn2aW7k9RwmbCHe4akF5hKuPT1-ycQds2W-boZoplFGVuttrPBaGzs1JsiOQ6HZdi6IhqxOp0UjgQAAgmkz5hStW0xTkB8Ex-jQq4UjpEe4X7lUlm-085CTTdfOOPYUQa9jLxryqKz9jD4cv7A"/>
</div>
<div class="p-sm flex flex-col flex-1">
<span class="text-xs font-label-bold text-on-surface-variant uppercase tracking-wider mb-1">StopTech</span>
<h3 class="font-label-bold text-label-bold text-on-surface line-clamp-2 mb-xs group-hover:text-secondary transition-colors">Sport Performance Brake Pads - Front Set</h3>
<p class="font-body-sm text-body-sm text-on-surface-variant text-[12px] mb-xs">SKU: ST-309-10010</p>
<div class="flex items-center gap-1 mb-md">
<div class="flex text-secondary">
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px] text-outline-variant" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
<span class="font-body-sm text-body-sm text-on-surface-variant text-[12px] ml-1">(84)</span>
</div>
<div class="mt-auto flex items-end justify-between">
<span class="font-price text-price text-on-surface">$89.50</span>
<button class="bg-secondary text-white p-2 rounded-DEFAULT hover:bg-secondary-container transition-colors flex items-center justify-center shadow-sm">
<span class="material-symbols-outlined text-[20px]">add_shopping_cart</span>
</button>
</div>
</div>
</div>
<!-- Product Card 3 -->
<div class="bg-surface-container-lowest rounded-lg border border-outline-variant overflow-hidden group hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:border-primary-container transition-all duration-300 flex flex-col relative">
<div class="absolute top-2 left-2 z-10 bg-surface-container-lowest/90 backdrop-blur-sm px-2 py-1 rounded-DEFAULT border border-outline-variant text-[10px] font-label-bold text-on-surface uppercase tracking-wider flex items-center gap-1">
<span class="material-symbols-outlined text-[12px] text-green-600">check_circle</span>
                        Fits Your 2022 Ford F-150
                    </div>
<div class="h-48 bg-white relative p-4 flex items-center justify-center border-b border-outline-variant/50">
<img alt="High end automotive brake caliper painted bright red isolated on white background" class="object-contain h-full w-full group-hover:scale-105 transition-transform duration-500" data-alt="High end automotive brake caliper painted bright red isolated on white background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9W7s1ESLe8ZQoo2WtipdvvR2YdoEba-kZlPTBZd5QSR2efPnbXAJOxMjJmN2bdz9DhwkKV4XkEf0XQHTxmR3Zh57UoqgICLDQs1RQP5x4BfO-i7X0HFJqBX-el6Ia8RbaxKgP5LyubkWlgs4Q1uk5U7w5BMdBj47-6_iq_ojjh9jeaZaVOOBMPmHJ-ZIacwWHLVdwq_sP4ukPC9nl0PZnYiGUU7hxw4TSyn96-YLThwuB5dWpE4v-OrfSidE1BiN8hIMWM-EBJiY"/>
</div>
<div class="p-sm flex flex-col flex-1">
<span class="text-xs font-label-bold text-on-surface-variant uppercase tracking-wider mb-1">Power Stop</span>
<h3 class="font-label-bold text-label-bold text-on-surface line-clamp-2 mb-xs group-hover:text-secondary transition-colors">Z36 Truck &amp; Tow Performance Caliper Set</h3>
<p class="font-body-sm text-body-sm text-on-surface-variant text-[12px] mb-xs">SKU: PS-S5152</p>
<div class="flex items-center gap-1 mb-md">
<div class="flex text-secondary">
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
<span class="font-body-sm text-body-sm text-on-surface-variant text-[12px] ml-1">(215)</span>
</div>
<div class="mt-auto flex items-end justify-between">
<span class="font-price text-price text-on-surface">$168.20</span>
<button class="bg-secondary text-white p-2 rounded-DEFAULT hover:bg-secondary-container transition-colors flex items-center justify-center shadow-sm">
<span class="material-symbols-outlined text-[20px]">add_shopping_cart</span>
</button>
</div>
</div>
</div>
</div>
<!-- Pagination -->
<div class="flex justify-center items-center gap-2 mt-lg">
<button class="p-2 border border-outline-variant rounded-DEFAULT text-on-surface-variant hover:border-primary-container hover:text-primary transition-colors disabled:opacity-50">
<span class="material-symbols-outlined">chevron_left</span>
</button>
<button class="w-8 h-8 rounded-DEFAULT bg-primary-container text-white font-label-bold text-label-bold flex items-center justify-center">1</button>
<button class="w-8 h-8 rounded-DEFAULT border border-outline-variant text-on-surface hover:bg-surface-container transition-colors font-label-bold text-label-bold flex items-center justify-center">2</button>
<button class="w-8 h-8 rounded-DEFAULT border border-outline-variant text-on-surface hover:bg-surface-container transition-colors font-label-bold text-label-bold flex items-center justify-center">3</button>
<span class="text-on-surface-variant">...</span>
<button class="w-8 h-8 rounded-DEFAULT border border-outline-variant text-on-surface hover:bg-surface-container transition-colors font-label-bold text-label-bold flex items-center justify-center">12</button>
<button class="p-2 border border-outline-variant rounded-DEFAULT text-on-surface-variant hover:border-primary-container hover:text-primary transition-colors">
<span class="material-symbols-outlined">chevron_right</span>
</button>
</div>
</div>
</main>
<!-- Footer -->
<footer class="bg-slate-900 dark:bg-black font-inter text-xs text-slate-400 full-width py-12 border-t border-slate-800 flat no shadows w-full px-8 flex flex-col md:flex-row justify-between items-center gap-6 max-w-[1440px] mx-auto mt-xl">
<div class="text-xl font-bold text-white">AutoPrecision</div>
<div class="flex flex-wrap gap-4 justify-center">
<a class="text-slate-400 hover:text-orange-500 transition-colors focus:ring-2 focus:ring-orange-500 rounded-sm" href="#">Privacy Policy</a>
<a class="text-slate-400 hover:text-orange-500 transition-colors focus:ring-2 focus:ring-orange-500 rounded-sm" href="#">Terms of Service</a>
<a class="text-slate-400 hover:text-orange-500 transition-colors focus:ring-2 focus:ring-orange-500 rounded-sm" href="#">Shipping &amp; Returns</a>
<a class="text-slate-400 hover:text-orange-500 transition-colors focus:ring-2 focus:ring-orange-500 rounded-sm" href="#">VIN Decoder</a>
<a class="text-slate-400 hover:text-orange-500 transition-colors focus:ring-2 focus:ring-orange-500 rounded-sm" href="#">Contact Support</a>
<a class="text-slate-400 hover:text-orange-500 transition-colors focus:ring-2 focus:ring-orange-500 rounded-sm" href="#">Wholesale Programs</a>
</div>
<div>© 2024 AutoPrecision Parts. All rights reserved. Precision Engineering for Every Drive.</div>
</footer>
</body></html>