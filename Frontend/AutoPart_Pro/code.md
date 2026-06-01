> Este arhivo se utilizara unicamente para hacer de puente para Opencode 

> MAQUETA DE LA PAGINA DE INICIO

<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>AutoPrecision - Premium Auto Parts Marketplace</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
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
                        "price": ["Inter"],
                        "body-sm": ["Inter"],
                        "body-md": ["Inter"],
                        "h1": ["Inter"],
                        "h2": ["Inter"],
                        "h3": ["Inter"],
                        "label-bold": ["Inter"],
                        "body-lg": ["Inter"]
                    },
                    "fontSize": {
                        "price": ["20px", {"lineHeight": "1", "fontWeight": "700"}],
                        "body-sm": ["14px", {"lineHeight": "1.5", "fontWeight": "400"}],
                        "body-md": ["16px", {"lineHeight": "1.5", "fontWeight": "400"}],
                        "h1": ["48px", {"lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "h2": ["36px", {"lineHeight": "1.2", "letterSpacing": "-0.01em", "fontWeight": "700"}],
                        "h3": ["24px", {"lineHeight": "1.3", "fontWeight": "600"}],
                        "label-bold": ["14px", {"lineHeight": "1", "fontWeight": "600"}],
                        "body-lg": ["18px", {"lineHeight": "1.6", "fontWeight": "400"}]
                    }
                }
            }
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .material-symbols-outlined[style*="FILL' 1"] {
            font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        body {
            background-color: #f8f9ff;
        }
    </style>
</head>
<body class="bg-background text-on-background font-body-md min-h-screen flex flex-col">
<!-- TopNavBar -->
<nav class="bg-white dark:bg-slate-900 font-inter antialiased text-sm font-medium docked full-width top-0 border-b border-b border-slate-200 dark:border-slate-800 shadow-sm sticky top-0 z-50 flex items-center justify-between w-full px-8 h-20 max-w-[1440px] mx-auto hidden md:flex">
<div class="flex items-center gap-xs">
<span class="text-2xl font-black tracking-tighter text-slate-900 dark:text-white">AutoPrecision</span>
</div>
<div class="flex items-center gap-gutter flex-1 justify-center">
<a class="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 px-sm py-xs rounded" href="#">Engine</a>
<a class="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 px-sm py-xs rounded" href="#">Brakes</a>
<a class="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 px-sm py-xs rounded" href="#">Suspension</a>
<a class="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 px-sm py-xs rounded" href="#">Transmission</a>
<a class="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 px-sm py-xs rounded" href="#">Electrical</a>
<a class="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 px-sm py-xs rounded" href="#">Accessories</a>
</div>
<div class="flex items-center gap-sm text-orange-600 dark:text-orange-500">
<button class="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 p-xs rounded-full flex items-center justify-center">
<span class="material-symbols-outlined" data-icon="shopping_cart">shopping_cart</span>
</button>
<button class="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 p-xs rounded-full flex items-center justify-center">
<span class="material-symbols-outlined" data-icon="person">person</span>
</button>
<button class="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200 p-xs rounded-full flex items-center justify-center">
<span class="material-symbols-outlined" data-icon="directions_car">directions_car</span>
</button>
</div>
</nav>
<!-- Mobile Header -->
<header class="md:hidden bg-white px-sm py-sm flex items-center justify-between shadow-sm sticky top-0 z-50">
<span class="text-xl font-black tracking-tighter text-slate-900">AutoPrecision</span>
<div class="flex items-center gap-xs">
<button class="p-xs text-orange-600"><span class="material-symbols-outlined">search</span></button>
<button class="p-xs text-orange-600"><span class="material-symbols-outlined">shopping_cart</span></button>
<button class="p-xs text-slate-900"><span class="material-symbols-outlined">menu</span></button>
</div>
</header>
<main class="flex-1 w-full max-w-[1440px] mx-auto pb-xl">
<!-- Hero Section -->
<section class="relative w-full h-[500px] md:h-[600px] bg-slate-900 flex items-center justify-center overflow-hidden">
<div class="absolute inset-0 opacity-40">
<img alt="Performance Auto Parts Background" class="w-full h-full object-cover" data-alt="High-performance modern sports car engine bay with immaculate clean metallic components and dramatic studio lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsfEqPyEElGJfz2kpC_Es8MoBTd2R9axVhwY2WFzlQdVz-qTTQCsN7AeAKMYDHRlQZmOM3JqB-iuG8BhxkHEnyLlLEudVvpaNsqeA0mZkbLBx6_6GR2OAyM3Iu-irobzg2JPzFmlrdJSEDKau50FLRSfOpIM2aM9FY2e8A-hMBIovseqmCjfuaOlCkQVPLgeLqJt4c-ZqP_foyeplyT7nDL63JHvZdEoPwVYnYD3yiJr3CrQNxSTnabojhtJZoyqxbEY-ql8Yjj_U"/>
<div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
</div>
<div class="relative z-10 w-full max-w-4xl px-sm md:px-margin text-center flex flex-col items-center">
<h1 class="font-h1 text-h1 text-white mb-sm">Precision Engineering for Every Drive</h1>
<p class="font-body-lg text-body-lg text-slate-300 mb-lg max-w-2xl mx-auto">Source OEM quality components for professional repairs or performance upgrades. Guaranteed fitment.</p>
<!-- Vehicle Selector Search -->
<div class="w-full bg-white p-sm md:p-md rounded-lg shadow-xl flex flex-col md:flex-row gap-sm items-end">
<div class="w-full flex-1 flex flex-col gap-xs text-left">
<label class="font-label-bold text-label-bold text-slate-700">Year</label>
<select class="w-full bg-surface-container-lowest border border-outline-variant text-on-surface rounded p-xs font-body-md focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors">
<option value="">Select Year</option>
<option>2024</option>
<option>2023</option>
<option>2022</option>
</select>
</div>
<div class="w-full flex-1 flex flex-col gap-xs text-left">
<label class="font-label-bold text-label-bold text-slate-700">Make</label>
<select class="w-full bg-surface-container-lowest border border-outline-variant text-on-surface rounded p-xs font-body-md focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors" disabled="">
<option value="">Select Make</option>
</select>
</div>
<div class="w-full flex-1 flex flex-col gap-xs text-left">
<label class="font-label-bold text-label-bold text-slate-700">Model</label>
<select class="w-full bg-surface-container-lowest border border-outline-variant text-on-surface rounded p-xs font-body-md focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors" disabled="">
<option value="">Select Model</option>
</select>
</div>
<button class="w-full md:w-auto bg-secondary text-white font-label-bold text-label-bold px-md py-sm rounded whitespace-nowrap hover:bg-opacity-90 transition-all flex items-center justify-center gap-xs h-[42px]">
<span class="material-symbols-outlined text-[20px]" data-icon="search">search</span>
                        Find Parts
                    </button>
</div>
</div>
</section>
<!-- Featured Categories -->
<section class="px-sm md:px-margin py-xl max-w-7xl mx-auto">
<h2 class="font-h2 text-h2 text-on-background mb-lg text-center md:text-left">Shop by Category</h2>
<div class="grid grid-cols-2 md:grid-cols-5 gap-sm md:gap-gutter">
<a class="flex flex-col items-center justify-center bg-white p-md rounded-xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 group" href="#">
<div class="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors mb-sm">
<span class="material-symbols-outlined text-[32px]" data-icon="settings">settings</span>
</div>
<span class="font-label-bold text-label-bold text-on-background group-hover:text-secondary transition-colors">Engines</span>
</a>
<a class="flex flex-col items-center justify-center bg-white p-md rounded-xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 group" href="#">
<div class="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors mb-sm">
<span class="material-symbols-outlined text-[32px]" data-icon="tire_repair">tire_repair</span>
</div>
<span class="font-label-bold text-label-bold text-on-background group-hover:text-secondary transition-colors">Tires</span>
</a>
<a class="flex flex-col items-center justify-center bg-white p-md rounded-xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 group" href="#">
<div class="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors mb-sm">
<span class="material-symbols-outlined text-[32px]" data-icon="stop_circle">stop_circle</span>
</div>
<span class="font-label-bold text-label-bold text-on-background group-hover:text-secondary transition-colors">Brakes</span>
</a>
<a class="flex flex-col items-center justify-center bg-white p-md rounded-xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 group" href="#">
<div class="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors mb-sm">
<span class="material-symbols-outlined text-[32px]" data-icon="lightbulb">lightbulb</span>
</div>
<span class="font-label-bold text-label-bold text-on-background group-hover:text-secondary transition-colors">Lighting</span>
</a>
<a class="flex flex-col items-center justify-center bg-white p-md rounded-xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 group col-span-2 md:col-span-1" href="#">
<div class="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors mb-sm">
<span class="material-symbols-outlined text-[32px]" data-icon="airline_seat_recline_normal">airline_seat_recline_normal</span>
</div>
<span class="font-label-bold text-label-bold text-on-background group-hover:text-secondary transition-colors">Interior</span>
</a>
</div>
</section>
<!-- Deals of the Day -->
<section class="px-sm md:px-margin py-xl max-w-7xl mx-auto">
<div class="flex items-center justify-between mb-lg">
<h2 class="font-h2 text-h2 text-on-background">Deals of the Day</h2>
<a class="font-label-bold text-label-bold text-secondary flex items-center gap-xs hover:underline" href="#">
                    View All <span class="material-symbols-outlined text-[16px]" data-icon="arrow_forward">arrow_forward</span>
</a>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
<!-- Product Card 1 -->
<div class="bg-surface-container-lowest rounded-lg overflow-hidden border border-slate-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.08)] hover:border-primary-container transition-all flex flex-col group">
<div class="relative aspect-square p-md bg-white flex items-center justify-center">
<span class="absolute top-sm left-sm bg-error text-on-error font-label-bold text-[10px] uppercase px-xs py-base rounded">-20%</span>
<img alt="Ceramic Brake Pads" class="w-full h-full object-contain mix-blend-multiply" data-alt="High performance ceramic brake pads set on clean white background studio lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCH7stSvuPe53CYR6wj6DOggv0Xj_Ty5vIYuQ1lGDTMAktx4ZxgIWk9LaWZpk5mQbmPcZsvhT93C__3bqIH9STHiTQEcMYDPYaM8ouSnTaEvzmy507_zk_5BYvKnkovZr2emcaBEQf-wRG7GzUpRBLwgxUgbfVgfe9vXMbpZwFtjqEsmGH3gS5UnUFPWAyV_jFR9JHfx7cWailIMoAduFnI4Q6xn73V36CBPTM4qTbq8ovOkbHow-1nWjlkl_KaGH0ERk8smYe_f4"/>
</div>
<div class="p-sm flex flex-col flex-1 border-t border-slate-50">
<span class="font-body-sm text-body-sm text-on-surface-variant mb-base">Brembo</span>
<h3 class="font-label-bold text-label-bold text-on-background mb-xs line-clamp-2">Premium Ceramic Brake Pad Set Front</h3>
<div class="flex items-center gap-base mb-md">
<div class="flex text-secondary">
<span class="material-symbols-outlined text-[16px]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" data-icon="star_half" style="font-variation-settings: 'FILL' 1;">star_half</span>
</div>
<span class="font-body-sm text-[12px] text-on-surface-variant">(124)</span>
</div>
<div class="mt-auto flex items-end justify-between">
<div>
<span class="font-body-sm text-[12px] text-on-surface-variant line-through block">$89.99</span>
<span class="font-price text-price text-on-background">$71.99</span>
</div>
<button aria-label="Add to cart" class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary-container hover:bg-primary-container hover:text-white transition-colors">
<span class="material-symbols-outlined" data-icon="add_shopping_cart">add_shopping_cart</span>
</button>
</div>
</div>
</div>
<!-- Product Card 2 -->
<div class="bg-surface-container-lowest rounded-lg overflow-hidden border border-slate-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.08)] hover:border-primary-container transition-all flex flex-col group">
<div class="relative aspect-square p-md bg-white flex items-center justify-center">
<img alt="LED Headlight Bulbs" class="w-full h-full object-contain mix-blend-multiply" data-alt="High intensity LED headlight bulb for automotive use on clean white background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMGtG_oT4ESixzx_a8uqjdUnjYCYAh-iJQ3Ftq6XD9opyPczthyv-0s-sXBeGUyyxVNRsZ8Za46ZCLAp-UnAA9V6OuGQc3EtMItIZTGvceOxD9qV5pzqII8G4Uob1-0lop6qtAFLn9sunZGZgPwYkZTH24Qob5xd3JA_lQ0i7DkEosBGyZ9tnpV5AE-v3T6X4nOklHpHoX5LR16D07Bt0ESKqxzLek30kouajgGmNgteUdHHWEhIF3AEuaKM9Hj1twrO8SKXMF5rM"/>
</div>
<div class="p-sm flex flex-col flex-1 border-t border-slate-50">
<span class="font-body-sm text-body-sm text-on-surface-variant mb-base">Sylvania</span>
<h3 class="font-label-bold text-label-bold text-on-background mb-xs line-clamp-2">SilverStar Ultra Halogen Headlight Bulb, Pack of 2</h3>
<div class="flex items-center gap-base mb-md">
<div class="flex text-secondary">
<span class="material-symbols-outlined text-[16px]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" data-icon="star">star</span>
</div>
<span class="font-body-sm text-[12px] text-on-surface-variant">(85)</span>
</div>
<div class="mt-auto flex items-end justify-between">
<div>
<span class="font-price text-price text-on-background">$45.50</span>
</div>
<button aria-label="Add to cart" class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary-container hover:bg-primary-container hover:text-white transition-colors">
<span class="material-symbols-outlined" data-icon="add_shopping_cart">add_shopping_cart</span>
</button>
</div>
</div>
</div>
<!-- Product Card 3 -->
<div class="bg-surface-container-lowest rounded-lg overflow-hidden border border-slate-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.08)] hover:border-primary-container transition-all flex flex-col group hidden md:flex">
<div class="relative aspect-square p-md bg-white flex items-center justify-center">
<span class="absolute top-sm left-sm bg-secondary text-white font-label-bold text-[10px] uppercase px-xs py-base rounded">Hot</span>
<img alt="Spark Plugs" class="w-full h-full object-contain mix-blend-multiply" data-alt="Performance automotive spark plugs set of 4 isolated on white background studio lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuIviLb_ONOmkunJoOVTxh-NKZTEL_3xdat_ybEAuUxkoKdxcydkRqaqDami3czOUi8LR8BY-vqxCrMyT5Fz0aqFKpfYTaOeazh6Pkingp6LazjwTlYXaoW_vgxynX4rInC80YfGDLVWcBlGC4ox6Q-x0ufVJkc4k1baHHDUQpwX1cIIOSLwqKh64ZPBIGNxuB1CNJPOWULSWdmB5coPpM--AUOASYTTYbFe1veBmn-eVu3_uIJA-mQe3_4c7BtTczWtYVfjWCOxk"/>
</div>
<div class="p-sm flex flex-col flex-1 border-t border-slate-50">
<span class="font-body-sm text-body-sm text-on-surface-variant mb-base">NGK</span>
<h3 class="font-label-bold text-label-bold text-on-background mb-xs line-clamp-2">Iridium IX Spark Plug (Pack of 4)</h3>
<div class="flex items-center gap-base mb-md">
<div class="flex text-secondary">
<span class="material-symbols-outlined text-[16px]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
<span class="font-body-sm text-[12px] text-on-surface-variant">(412)</span>
</div>
<div class="mt-auto flex items-end justify-between">
<div>
<span class="font-price text-price text-on-background">$32.00</span>
</div>
<button aria-label="Add to cart" class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary-container hover:bg-primary-container hover:text-white transition-colors">
<span class="material-symbols-outlined" data-icon="add_shopping_cart">add_shopping_cart</span>
</button>
</div>
</div>
</div>
<!-- Product Card 4 -->
<div class="bg-surface-container-lowest rounded-lg overflow-hidden border border-slate-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.08)] hover:border-primary-container transition-all flex flex-col group hidden lg:flex">
<div class="relative aspect-square p-md bg-white flex items-center justify-center">
<img alt="Air Filter" class="w-full h-full object-contain mix-blend-multiply" data-alt="Automotive air filter clean element on white background studio macro shot" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBggEF3MBMoUhc6QQqif4WOOwDqq_dIcE2dafGsB-W-1McA3XJqqTqm7d2h_JyHLNfVhruszcSu-nT-taF6L9OzWr35onbZWgJszIm97iUPHL5DJkajpWDfo2nXbOzA0DUHZ9NvofA7ZiHCfogsknHJtU-4HsU2l2PikFjdANSnceYGakrv_21tVR8wVRazVE9Dcn6wPiNMksRTXVF2xzLDdFKDL2YIQC95zF1TjHsI18Z1bsDyM-i9MXssqbBZOT9XTmHnT_-M-IU"/>
</div>
<div class="p-sm flex flex-col flex-1 border-t border-slate-50">
<span class="font-body-sm text-body-sm text-on-surface-variant mb-base">K&amp;N</span>
<h3 class="font-label-bold text-label-bold text-on-background mb-xs line-clamp-2">High Performance Replacement Air Filter</h3>
<div class="flex items-center gap-base mb-md">
<div class="flex text-secondary">
<span class="material-symbols-outlined text-[16px]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" data-icon="star_half">star_half</span>
</div>
<span class="font-body-sm text-[12px] text-on-surface-variant">(89)</span>
</div>
<div class="mt-auto flex items-end justify-between">
<div>
<span class="font-price text-price text-on-background">$54.99</span>
</div>
<button aria-label="Add to cart" class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary-container hover:bg-primary-container hover:text-white transition-colors">
<span class="material-symbols-outlined" data-icon="add_shopping_cart">add_shopping_cart</span>
</button>
</div>
</div>
</div>
</div>
</section>
<!-- Why Shop With Us -->
<section class="bg-surface-container-lowest border-y border-outline-variant py-xl mt-lg">
<div class="max-w-7xl mx-auto px-sm md:px-margin">
<div class="grid grid-cols-1 md:grid-cols-3 gap-lg text-center">
<div class="flex flex-col items-center max-w-sm mx-auto">
<div class="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center text-primary-container mb-sm">
<span class="material-symbols-outlined text-[32px]" data-icon="verified">verified</span>
</div>
<h3 class="font-h3 text-h3 text-on-background mb-xs">OEM Quality Guarantee</h3>
<p class="font-body-md text-body-md text-on-surface-variant">We source directly from trusted manufacturers to ensure every part meets or exceeds original equipment specifications.</p>
</div>
<div class="flex flex-col items-center max-w-sm mx-auto">
<div class="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center text-primary-container mb-sm">
<span class="material-symbols-outlined text-[32px]" data-icon="local_shipping">local_shipping</span>
</div>
<h3 class="font-h3 text-h3 text-on-background mb-xs">Fast &amp; Free Shipping</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Get back on the road faster. Free standard shipping on orders over $50, with expedited options available at checkout.</p>
</div>
<div class="flex flex-col items-center max-w-sm mx-auto">
<div class="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center text-primary-container mb-sm">
<span class="material-symbols-outlined text-[32px]" data-icon="support_agent">support_agent</span>
</div>
<h3 class="font-h3 text-h3 text-on-background mb-xs">Expert Support</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Unsure about fitment? Our team of certified automotive specialists is available 7 days a week to help you find the exact part.</p>
</div>
</div>
</div>
</section>
</main>
<!-- Footer -->
<footer class="bg-slate-900 dark:bg-black font-inter text-xs text-slate-400 full-width py-12 border-t border-slate-800 flat no shadows w-full px-8 flex flex-col md:flex-row justify-between items-center gap-6 max-w-[1440px] mx-auto mt-auto">
<div class="flex flex-col items-center md:items-start gap-sm">
<span class="text-xl font-bold text-white">AutoPrecision</span>
<p>© 2024 AutoPrecision Parts. All rights reserved. Precision Engineering for Every Drive.</p>
</div>
<div class="flex flex-wrap justify-center gap-md">
<a class="text-slate-400 hover:text-orange-500 transition-colors focus:ring-2 focus:ring-orange-500 rounded px-1" href="#">Privacy Policy</a>
<a class="text-slate-400 hover:text-orange-500 transition-colors focus:ring-2 focus:ring-orange-500 rounded px-1" href="#">Terms of Service</a>
<a class="text-slate-400 hover:text-orange-500 transition-colors focus:ring-2 focus:ring-orange-500 rounded px-1" href="#">Shipping &amp; Returns</a>
<a class="text-slate-400 hover:text-orange-500 transition-colors focus:ring-2 focus:ring-orange-500 rounded px-1" href="#">VIN Decoder</a>
<a class="text-slate-400 hover:text-orange-500 transition-colors focus:ring-2 focus:ring-orange-500 rounded px-1" href="#">Contact Support</a>
<a class="text-slate-400 hover:text-orange-500 transition-colors focus:ring-2 focus:ring-orange-500 rounded px-1" href="#">Wholesale Programs</a>
</div>
</footer>
</body></html>