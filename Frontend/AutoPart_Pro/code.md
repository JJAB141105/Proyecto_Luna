<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8">
<meta content="width=device-width, initial-scale=1.0" name="viewport">
<title>Account Settings - AutoParts Pro</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-secondary": "#ffffff",
                        "primary": "#000000",
                        "inverse-on-surface": "#eaf1ff",
                        "on-primary-container": "#7c839b",
                        "surface": "#f8f9ff",
                        "surface-container-high": "#dce9ff",
                        "on-surface-variant": "#45464d",
                        "surface-container-highest": "#d3e4fe",
                        "on-error": "#ffffff",
                        "inverse-surface": "#213145",
                        "on-tertiary-fixed": "#0d1c2f",
                        "on-tertiary-container": "#76859b",
                        "surface-tint": "#565e74",
                        "secondary": "#a73a00",
                        "error": "#ba1a1a",
                        "surface-container": "#e5eeff",
                        "primary-container": "#131b2e",
                        "secondary-fixed-dim": "#ffb599",
                        "primary-fixed": "#dae2fd",
                        "on-background": "#0b1c30",
                        "surface-dim": "#cbdbf5",
                        "on-tertiary": "#ffffff",
                        "surface-variant": "#d3e4fe",
                        "on-primary": "#ffffff",
                        "outline-variant": "#c6c6cd",
                        "inverse-primary": "#bec6e0",
                        "on-tertiary-fixed-variant": "#3a485c",
                        "outline": "#76777d",
                        "on-secondary-fixed": "#370e00",
                        "on-secondary-container": "#571a00",
                        "on-primary-fixed": "#131b2e",
                        "tertiary-fixed-dim": "#b9c7e0",
                        "primary-fixed-dim": "#bec6e0",
                        "on-surface": "#0b1c30",
                        "on-secondary-fixed-variant": "#7f2b00",
                        "surface-container-lowest": "#ffffff",
                        "secondary-container": "#fd651e",
                        "surface-bright": "#f8f9ff",
                        "error-container": "#ffdad6",
                        "background": "#f8f9ff",
                        "secondary-fixed": "#ffdbce",
                        "on-primary-fixed-variant": "#3f465c",
                        "on-error-container": "#93000a",
                        "tertiary": "#000000",
                        "tertiary-container": "#0d1c2f",
                        "surface-container-low": "#eff4ff",
                        "tertiary-fixed": "#d5e3fd"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "sm": "16px",
                        "lg": "40px",
                        "gutter": "24px",
                        "xs": "8px",
                        "margin": "32px",
                        "base": "4px",
                        "xl": "64px",
                        "md": "24px"
                    },
                    "fontFamily": {
                        "h2": ["Inter"],
                        "price": ["Inter"],
                        "body-md": ["Inter"],
                        "h1": ["Inter"],
                        "body-lg": ["Inter"],
                        "label-bold": ["Inter"],
                        "body-sm": ["Inter"],
                        "h3": ["Inter"]
                    },
                    "fontSize": {
                        "h2": ["36px", { "lineHeight": "1.2", "letterSpacing": "-0.01em", "fontWeight": "700" }],
                        "price": ["20px", { "lineHeight": "1", "fontWeight": "700" }],
                        "body-md": ["16px", { "lineHeight": "1.5", "fontWeight": "400" }],
                        "h1": ["48px", { "lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
                        "label-bold": ["14px", { "lineHeight": "1", "fontWeight": "600" }],
                        "body-sm": ["14px", { "lineHeight": "1.5", "fontWeight": "400" }],
                        "h3": ["24px", { "lineHeight": "1.3", "fontWeight": "600" }]
                    }
                }
            }
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .icon-fill {
            font-variation-settings: 'FILL' 1;
        }
    </style>
<style>*, ::before, ::after{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness:proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgb(59 130 246 / 0.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness:proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgb(59 130 246 / 0.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }/* ! tailwindcss v3.4.17 | MIT License | https://tailwindcss.com */*,::after,::before{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}::after,::before{--tw-content:''}:host,html{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}[type='text'],input:where(:not([type])),[type='email'],[type='url'],[type='password'],[type='number'],[type='date'],[type='datetime-local'],[type='month'],[type='search'],[type='tel'],[type='time'],[type='week'],[multiple],textarea,select{-webkit-appearance:none;appearance:none;background-color:#fff;border-color:#6b7280;border-width:1px;border-radius:0px;padding-top:0.5rem;padding-right:0.75rem;padding-bottom:0.5rem;padding-left:0.75rem;font-size:1rem;line-height:1.5rem;--tw-shadow:0 0 #0000;}[type='text']:focus, input:where(:not([type])):focus, [type='email']:focus, [type='url']:focus, [type='password']:focus, [type='number']:focus, [type='date']:focus, [type='datetime-local']:focus, [type='month']:focus, [type='search']:focus, [type='tel']:focus, [type='time']:focus, [type='week']:focus, [multiple]:focus, textarea:focus, select:focus{outline:2px solid transparent;outline-offset:2px;--tw-ring-inset:var(--tw-empty,/*!*/ /*!*/);--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:#2563eb;--tw-ring-offset-shadow:var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow:var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);border-color:#2563eb}input::placeholder,textarea::placeholder{color:#6b7280;opacity:1}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-date-and-time-value{min-height:1.5em;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit,::-webkit-datetime-edit-year-field,::-webkit-datetime-edit-month-field,::-webkit-datetime-edit-day-field,::-webkit-datetime-edit-hour-field,::-webkit-datetime-edit-minute-field,::-webkit-datetime-edit-second-field,::-webkit-datetime-edit-millisecond-field,::-webkit-datetime-edit-meridiem-field{padding-top:0;padding-bottom:0}select{background-image:url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");background-position:right 0.5rem center;background-repeat:no-repeat;background-size:1.5em 1.5em;padding-right:2.5rem;print-color-adjust:exact}[multiple],[size]:where(select:not([size="1"])){background-image:initial;background-position:initial;background-repeat:unset;background-size:initial;padding-right:0.75rem;print-color-adjust:unset}[type='checkbox'],[type='radio']{-webkit-appearance:none;appearance:none;padding:0;print-color-adjust:exact;display:inline-block;vertical-align:middle;background-origin:border-box;-webkit-user-select:none;user-select:none;flex-shrink:0;height:1rem;width:1rem;color:#2563eb;background-color:#fff;border-color:#6b7280;border-width:1px;--tw-shadow:0 0 #0000}[type='checkbox']{border-radius:0px}[type='radio']{border-radius:100%}[type='checkbox']:focus,[type='radio']:focus{outline:2px solid transparent;outline-offset:2px;--tw-ring-inset:var(--tw-empty,/*!*/ /*!*/);--tw-ring-offset-width:2px;--tw-ring-offset-color:#fff;--tw-ring-color:#2563eb;--tw-ring-offset-shadow:var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow:var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}[type='checkbox']:checked,[type='radio']:checked{border-color:transparent;background-color:currentColor;background-size:100% 100%;background-position:center;background-repeat:no-repeat}[type='checkbox']:checked{background-image:url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M12.207 4.793a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L6.5 9.086l4.293-4.293a1 1 0 011.414 0z'/%3e%3c/svg%3e");}@media (forced-colors: active) {[type='checkbox']:checked{-webkit-appearance:auto;appearance:auto}}[type='radio']:checked{background-image:url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3ccircle cx='8' cy='8' r='3'/%3e%3c/svg%3e");}@media (forced-colors: active) {[type='radio']:checked{-webkit-appearance:auto;appearance:auto}}[type='checkbox']:checked:hover,[type='checkbox']:checked:focus,[type='radio']:checked:hover,[type='radio']:checked:focus{border-color:transparent;background-color:currentColor}[type='checkbox']:indeterminate{background-image:url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 16 16'%3e%3cpath stroke='white' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M4 8h8'/%3e%3c/svg%3e");border-color:transparent;background-color:currentColor;background-size:100% 100%;background-position:center;background-repeat:no-repeat;}@media (forced-colors: active) {[type='checkbox']:indeterminate{-webkit-appearance:auto;appearance:auto}}[type='checkbox']:indeterminate:hover,[type='checkbox']:indeterminate:focus{border-color:transparent;background-color:currentColor}[type='file']{background:unset;border-color:inherit;border-width:0;border-radius:0;padding:0;font-size:unset;line-height:inherit}[type='file']:focus{outline:1px solid ButtonText;outline:1px auto -webkit-focus-ring-color}.pointer-events-none{pointer-events:none}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0px}.left-0{left:0px}.right-sm{right:16px}.top-0{top:0px}.top-1\/2{top:50%}.z-40{z-index:40}.z-50{z-index:50}.mx-auto{margin-left:auto;margin-right:auto}.mb-lg{margin-bottom:40px}.mb-md{margin-bottom:24px}.mb-sm{margin-bottom:16px}.mb-xs{margin-bottom:8px}.mt-1{margin-top:0.25rem}.mt-auto{margin-top:auto}.mt-base{margin-top:4px}.mt-sm{margin-top:16px}.mt-xs{margin-top:8px}.flex{display:flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-32{height:8rem}.h-4{height:1rem}.h-full{height:100%}.h-lg{height:40px}.h-screen{height:100vh}.w-10{width:2.5rem}.w-32{width:8rem}.w-4{width:1rem}.w-64{width:16rem}.w-full{width:100%}.max-w-4xl{max-width:56rem}.flex-1{flex:1 1 0%}.-translate-y-1\/2{--tw-translate-y:-50%;transform:translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.cursor-pointer{cursor:pointer}.appearance-none{-webkit-appearance:none;appearance:none}.grid-cols-1{grid-template-columns:repeat(1, minmax(0, 1fr))}.flex-col{flex-direction:column}.items-start{align-items:flex-start}.items-center{align-items:center}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-3{gap:0.75rem}.gap-base{gap:4px}.gap-gutter{gap:24px}.gap-sm{gap:16px}.gap-xs{gap:8px}.space-y-2 > :not([hidden]) ~ :not([hidden]){--tw-space-y-reverse:0;margin-top:calc(0.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(0.5rem * var(--tw-space-y-reverse))}.space-y-base > :not([hidden]) ~ :not([hidden]){--tw-space-y-reverse:0;margin-top:calc(4px * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(4px * var(--tw-space-y-reverse))}.space-y-gutter > :not([hidden]) ~ :not([hidden]){--tw-space-y-reverse:0;margin-top:calc(24px * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(24px * var(--tw-space-y-reverse))}.space-y-md > :not([hidden]) ~ :not([hidden]){--tw-space-y-reverse:0;margin-top:calc(24px * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(24px * var(--tw-space-y-reverse))}.space-y-sm > :not([hidden]) ~ :not([hidden]){--tw-space-y-reverse:0;margin-top:calc(16px * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(16px * var(--tw-space-y-reverse))}.space-y-xs > :not([hidden]) ~ :not([hidden]){--tw-space-y-reverse:0;margin-top:calc(8px * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(8px * var(--tw-space-y-reverse))}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.rounded{border-radius:0.25rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:0.5rem}.rounded-l-lg{border-top-left-radius:0.5rem;border-bottom-left-radius:0.5rem}.border{border-width:1px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-r{border-right-width:1px}.border-r-4{border-right-width:4px}.border-t{border-top-width:1px}.border-outline-variant{--tw-border-opacity:1;border-color:rgb(198 198 205 / var(--tw-border-opacity, 1))}.border-outline-variant\/30{border-color:rgb(198 198 205 / 0.3)}.border-outline-variant\/50{border-color:rgb(198 198 205 / 0.5)}.border-primary-container{--tw-border-opacity:1;border-color:rgb(19 27 46 / var(--tw-border-opacity, 1))}.border-secondary-container{--tw-border-opacity:1;border-color:rgb(253 101 30 / var(--tw-border-opacity, 1))}.border-surface-container-high{--tw-border-opacity:1;border-color:rgb(220 233 255 / var(--tw-border-opacity, 1))}.bg-black\/40{background-color:rgb(0 0 0 / 0.4)}.bg-secondary-container{--tw-bg-opacity:1;background-color:rgb(253 101 30 / var(--tw-bg-opacity, 1))}.bg-surface{--tw-bg-opacity:1;background-color:rgb(248 249 255 / var(--tw-bg-opacity, 1))}.bg-surface-bright{--tw-bg-opacity:1;background-color:rgb(248 249 255 / var(--tw-bg-opacity, 1))}.bg-surface-container{--tw-bg-opacity:1;background-color:rgb(229 238 255 / var(--tw-bg-opacity, 1))}.bg-surface-container-lowest{--tw-bg-opacity:1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-white\/80{background-color:rgb(255 255 255 / 0.8)}.object-cover{object-fit:cover}.p-md{padding:24px}.p-sm{padding:16px}.p-xs{padding:8px}.px-4{padding-left:1rem;padding-right:1rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.px-md{padding-left:24px;padding-right:24px}.px-sm{padding-left:16px;padding-right:16px}.py-1{padding-top:0.25rem;padding-bottom:0.25rem}.py-3{padding-top:0.75rem;padding-bottom:0.75rem}.py-6{padding-top:1.5rem;padding-bottom:1.5rem}.py-xs{padding-top:8px;padding-bottom:8px}.pb-xs{padding-bottom:8px}.pt-md{padding-top:24px}.pt-sm{padding-top:16px}.pt-xs{padding-top:8px}.font-body-md{font-family:Inter}.font-body-sm{font-family:Inter}.font-h2{font-family:Inter}.font-h3{font-family:Inter}.font-label-bold{font-family:Inter}.text-\[20px\]{font-size:20px}.text-body-md{font-size:16px;line-height:1.5;font-weight:400}.text-body-sm{font-size:14px;line-height:1.5;font-weight:400}.text-h2{font-size:36px;line-height:1.2;letter-spacing:-0.01em;font-weight:700}.text-h3{font-size:24px;line-height:1.3;font-weight:600}.text-label-bold{font-size:14px;line-height:1;font-weight:600}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:0.75rem;line-height:1rem}.font-black{font-weight:900}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.tracking-tighter{letter-spacing:-0.05em}.text-on-primary{--tw-text-opacity:1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-on-secondary{--tw-text-opacity:1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-on-surface{--tw-text-opacity:1;color:rgb(11 28 48 / var(--tw-text-opacity, 1))}.text-on-surface-variant{--tw-text-opacity:1;color:rgb(69 70 77 / var(--tw-text-opacity, 1))}.text-primary{--tw-text-opacity:1;color:rgb(0 0 0 / var(--tw-text-opacity, 1))}.text-secondary-container{--tw-text-opacity:1;color:rgb(253 101 30 / var(--tw-text-opacity, 1))}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-0{opacity:0}.shadow-\[0_2px_10px_rgba\(0\2c 0\2c 0\2c 0\.02\)\]{--tw-shadow:0 2px 10px rgba(0,0,0,0.02);--tw-shadow-colored:0 2px 10px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 2px 0 rgb(0 0 0 / 0.05);--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.backdrop-blur-md{--tw-backdrop-blur:blur(12px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(0.4, 0, 0.2, 1);transition-duration:150ms}.transition-colors{transition-property:color, background-color, border-color, fill, stroke, -webkit-text-decoration-color;transition-property:color, background-color, border-color, text-decoration-color, fill, stroke;transition-property:color, background-color, border-color, text-decoration-color, fill, stroke, -webkit-text-decoration-color;transition-timing-function:cubic-bezier(0.4, 0, 0.2, 1);transition-duration:150ms}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(0.4, 0, 0.2, 1);transition-duration:150ms}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(0.4, 0, 0.2, 1);transition-duration:150ms}.duration-150{transition-duration:150ms}.duration-200{transition-duration:200ms}.hover\:bg-secondary:hover{--tw-bg-opacity:1;background-color:rgb(167 58 0 / var(--tw-bg-opacity, 1))}.hover\:bg-surface-container:hover{--tw-bg-opacity:1;background-color:rgb(229 238 255 / var(--tw-bg-opacity, 1))}.hover\:text-on-surface:hover{--tw-text-opacity:1;color:rgb(11 28 48 / var(--tw-text-opacity, 1))}.focus\:border-primary-container:focus{--tw-border-opacity:1;border-color:rgb(19 27 46 / var(--tw-border-opacity, 1))}.focus\:ring-1:focus{--tw-ring-offset-shadow:var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow:var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000)}.focus\:ring-primary-container:focus{--tw-ring-opacity:1;--tw-ring-color:rgb(19 27 46 / var(--tw-ring-opacity, 1))}.focus\:ring-secondary-container:focus{--tw-ring-opacity:1;--tw-ring-color:rgb(253 101 30 / var(--tw-ring-opacity, 1))}.active\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.group:hover .group-hover\:border-secondary-container{--tw-border-opacity:1;border-color:rgb(253 101 30 / var(--tw-border-opacity, 1))}.group:hover .group-hover\:text-primary{--tw-text-opacity:1;color:rgb(0 0 0 / var(--tw-text-opacity, 1))}.group:hover .group-hover\:opacity-100{opacity:1}@media (min-width: 640px){.sm\:w-1\/3{width:33.333333%}.sm\:flex-row{flex-direction:row}}@media (min-width: 768px){.md\:ml-64{margin-left:16rem}.md\:flex{display:flex}.md\:hidden{display:none}.md\:grid-cols-2{grid-template-columns:repeat(2, minmax(0, 1fr))}.md\:flex-row{flex-direction:row}.md\:p-gutter{padding:24px}}</style></head>
<body class="bg-surface text-on-surface font-body-md text-body-md antialiased h-screen overflow-hidden flex flex-col md:flex-row">
<!-- TopAppBar (Mobile Fallback / Full Width Header) -->
<header class="bg-surface-container-lowest text-on-surface font-label-bold text-label-bold shadow-sm md:hidden flex justify-between items-center px-6 py-3 w-full sticky top-0 bg-white/80 backdrop-blur-md z-50">
<div class="text-xl font-black tracking-tighter text-on-surface uppercase">AutoParts Pro</div>
<div class="flex items-center gap-xs">
<button class="p-xs hover:bg-surface-container transition-colors duration-200 rounded-full active:scale-95 transition-transform text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="search">search</span>
</button>
<button class="p-xs hover:bg-surface-container transition-colors duration-200 rounded-full active:scale-95 transition-transform text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="notifications">notifications</span>
</button>
<button class="p-xs hover:bg-surface-container transition-colors duration-200 rounded-full active:scale-95 transition-transform text-on-surface-variant">
<span class="material-symbols-outlined" data-icon="account_circle">account_circle</span>
</button>
</div>
</header>
<!-- SideNavBar -->
<nav class="bg-surface-container-lowest text-on-surface border-r border-outline-variant h-screen w-64 fixed left-0 top-0 hidden md:flex flex-col py-6 space-y-2 z-40">
<div class="px-6 mb-lg">
<div class="text-xl font-black tracking-tighter text-on-surface uppercase mb-sm">AutoParts Pro</div>
<div class="flex items-center gap-sm">
<img alt="Seller Profile Logo" class="w-10 h-10 rounded-full object-cover border border-outline-variant" data-alt="professional headshot of a mature male automotive parts seller in a clean workshop setting with bright lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuChzuY3hAs0a1xC-HkK6d1sqfK2hN9c3Y5qJmN1SimmEWQUbz3PUy8ZRGoU2dWFOiThUjaKU8QIn-a7uFVZ3MrdKIS8u5HABb_SHk5RiCB5PF4KLakyrxP9t5CZmvlN1O2ESnB6rvSyWVhsbTM3dDMq5e6eGHxpULu8uc-Mp5Bx_z44Trak6XP37-7HPKu6LfX9TOdZraxxMlJADxzz02MYLDdFgFWa5m1OoULZzqCcxkDPRqU-SLWty87cHSBBzev178q6TRTQDnE">
<div>
<div class="font-label-bold text-label-bold text-on-surface">Seller Hub</div>
<div class="font-body-sm text-body-sm text-on-surface-variant">OEM Certified Partner</div>
</div>
</div>
</div>
<div class="flex-1 overflow-y-auto space-y-base px-sm">
<a class="flex items-center gap-3 text-on-surface-variant px-4 py-3 hover:bg-surface-container transition-all cursor-pointer rounded-lg" href="#">
<span class="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span class="font-label-bold text-label-bold">Dashboard</span>
</a>
<a class="flex items-center gap-3 text-on-surface-variant px-4 py-3 hover:bg-surface-container transition-all cursor-pointer rounded-lg" href="#">
<span class="material-symbols-outlined" data-icon="minor_crash">minor_crash</span>
<span class="font-label-bold text-label-bold">Inventory</span>
</a>
<a class="flex items-center gap-3 text-on-surface-variant px-4 py-3 hover:bg-surface-container transition-all cursor-pointer rounded-lg" href="#">
<span class="material-symbols-outlined" data-icon="receipt_long">receipt_long</span>
<span class="font-label-bold text-label-bold">Sales Orders</span>
</a>
<a class="flex items-center gap-3 text-on-surface-variant px-4 py-3 hover:bg-surface-container transition-all cursor-pointer rounded-lg" href="#">
<span class="material-symbols-outlined" data-icon="grade">grade</span>
<span class="font-label-bold text-label-bold">Customer Reviews</span>
</a>
<a class="flex items-center gap-3 bg-surface-container text-secondary-container font-semibold border-r-4 border-secondary-container px-4 py-3 cursor-pointer transition-all duration-150 rounded-l-lg" href="#">
<span class="material-symbols-outlined icon-fill" data-icon="settings">settings</span>
<span class="font-label-bold text-label-bold text-on-surface">Account Settings</span>
</a>
</div>
<div class="px-6 mt-auto space-y-sm">
<button class="w-full bg-secondary-container text-on-secondary font-label-bold text-label-bold py-xs px-sm rounded-lg hover:bg-secondary transition-colors duration-200">
                List New Part
            </button>
<div class="border-t border-outline-variant pt-sm space-y-base">
<a class="flex items-center gap-3 text-on-surface-variant hover:text-on-surface transition-colors py-1" href="#">
<span class="material-symbols-outlined text-[20px]" data-icon="shield_lock">shield_lock</span>
<span class="font-body-sm text-body-sm">Security</span>
</a>
<a class="flex items-center gap-3 text-on-surface-variant hover:text-on-surface transition-colors py-1" href="#">
<span class="material-symbols-outlined text-[20px]" data-icon="contact_support">contact_support</span>
<span class="font-body-sm text-body-sm">Support</span>
</a>
</div>
</div>
</nav>
<!-- Main Content Canvas -->
<main class="flex-1 md:ml-64 overflow-y-auto bg-surface p-md md:p-gutter">
<div class="max-w-4xl mx-auto space-y-gutter">
<div class="mb-lg">
<h1 class="font-h2 text-h2 text-on-surface">Account Settings</h1>
<p class="font-body-md text-body-md text-on-surface-variant mt-xs">Manage your profile, security preferences, and seller configurations.</p>
</div>
<!-- Bento Grid Layout for Settings -->
<div class="grid grid-cols-1 gap-gutter">
<!-- Profile Section -->
<section class="bg-surface-container-lowest rounded-lg shadow-[0_2px_10px_rgba(0,0,0,0.02)] p-md border border-outline-variant/30">
<h2 class="font-h3 text-h3 text-on-surface mb-md flex items-center gap-xs">
<span class="material-symbols-outlined text-secondary-container" data-icon="person">person</span>
                        Profile Information
                    </h2>
<div class="flex flex-col sm:flex-row gap-gutter">
<div class="flex flex-col items-center gap-sm sm:w-1/3">
<div class="relative group cursor-pointer">
<img alt="Avatar" class="w-32 h-32 rounded-full object-cover border-2 border-surface-container-high group-hover:border-secondary-container transition-colors" data-alt="professional headshot of a mature male automotive parts seller in a clean workshop setting with bright lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnIOEdZVqMqcWwDcVfcQK-ilkPcfiY89tCngEOhPMdfTUvIWCXx2vmqGeFEg09stG9AJhqUa9krH8IteoqxlA47qggWyoDLUj3gE_XqFxcYQ2i4b4vVnaAhDEGofbxspFpOb8aq4RGroab5oFeU3GHDlXd6hMFt-V_RVnR8cj1UalouGiQs-m9-VqcsG_ig_vuCxssKuGVxiqPL10bSyj3IyLZBoxMh1JhrqxU41HE_5IxHyQSlH9V5qsCieaEp9VHWI5uvwN2REQ">
<div class="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
<span class="material-symbols-outlined text-on-primary" data-icon="photo_camera">photo_camera</span>
</div>
</div>
<button class="font-label-bold text-label-bold text-primary border border-outline-variant rounded-lg px-sm py-xs hover:bg-surface-container transition-colors">
                                Change Avatar
                            </button>
</div>
<div class="flex-1 space-y-sm">
<div class="flex flex-col gap-base">
<label class="font-label-bold text-label-bold text-on-surface">Full Name</label>
<input class="w-full bg-surface-bright border border-outline-variant rounded px-sm py-xs font-body-md text-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-all" type="text" value="Robert Sterling">
</div>
<div class="flex flex-col gap-base">
<label class="font-label-bold text-label-bold text-on-surface">Email Address</label>
<input class="w-full bg-surface-bright border border-outline-variant rounded px-sm py-xs font-body-md text-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-all" type="email" value="r.sterling@oemparts.com">
</div>
<div class="flex flex-col gap-base">
<label class="font-label-bold text-label-bold text-on-surface">Phone Number</label>
<input class="w-full bg-surface-bright border border-outline-variant rounded px-sm py-xs font-body-md text-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-all" type="tel" value="+1 (555) 019-2837">
</div>
<div class="pt-sm flex justify-end">
<button class="bg-secondary-container text-on-secondary font-label-bold text-label-bold py-xs px-md rounded-lg hover:bg-secondary transition-colors shadow-sm">
                                    Save Profile
                                </button>
</div>
</div>
</div>
</section>
<!-- Security Section -->
<section class="bg-surface-container-lowest rounded-lg shadow-[0_2px_10px_rgba(0,0,0,0.02)] p-md border border-outline-variant/30">
<h2 class="font-h3 text-h3 text-on-surface mb-md flex items-center gap-xs">
<span class="material-symbols-outlined text-secondary-container" data-icon="lock">lock</span>
                        Security Settings
                    </h2>
<div class="space-y-gutter">
<div class="grid grid-cols-1 md:grid-cols-2 gap-gutter">
<div class="space-y-sm">
<h3 class="font-label-bold text-label-bold text-on-surface">Change Password</h3>
<div class="flex flex-col gap-base">
<label class="font-body-sm text-body-sm text-on-surface-variant">Current Password</label>
<input class="w-full bg-surface-bright border border-outline-variant rounded px-sm py-xs font-body-md text-body-md focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-all" type="password">
</div>
<div class="flex flex-col gap-base">
<label class="font-body-sm text-body-sm text-on-surface-variant">New Password</label>
<input class="w-full bg-surface-bright border border-outline-variant rounded px-sm py-xs font-body-md text-body-md focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-all" type="password">
</div>
<div class="pt-xs">
<button class="font-label-bold text-label-bold text-primary border border-primary-container rounded-lg px-md py-xs hover:bg-surface-container transition-colors">
                                        Update Password
                                    </button>
</div>
</div>
<div class="bg-surface p-sm rounded-lg border border-outline-variant/50 flex flex-col justify-center h-full">
<div class="flex justify-between items-start mb-sm">
<div>
<h3 class="font-label-bold text-label-bold text-on-surface">Two-Factor Authentication</h3>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-base">Add an extra layer of security to your seller account.</p>
</div>
<span class="material-symbols-outlined text-on-surface-variant" data-icon="security">security</span>
</div>
<div class="flex items-center justify-between mt-auto pt-sm border-t border-outline-variant/30">
<span class="font-body-sm text-body-sm text-on-surface">Status: <strong class="text-secondary-container">Enabled</strong></span>
<button class="font-label-bold text-label-bold text-on-surface-variant hover:text-on-surface transition-colors">
                                        Manage 2FA
                                    </button>
</div>
</div>
</div>
</div>
</section>
<!-- Seller Preferences & Notifications Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-gutter">
<!-- Notifications -->
<section class="bg-surface-container-lowest rounded-lg shadow-[0_2px_10px_rgba(0,0,0,0.02)] p-md border border-outline-variant/30">
<h2 class="font-h3 text-h3 text-on-surface mb-md flex items-center gap-xs">
<span class="material-symbols-outlined text-secondary-container" data-icon="notifications_active">notifications_active</span>
                            Notifications
                        </h2>
<div class="space-y-md">
<div>
<h3 class="font-label-bold text-label-bold text-on-surface mb-xs border-b border-outline-variant/30 pb-xs">Order Updates</h3>
<div class="space-y-xs mt-sm">
<label class="flex items-center gap-sm cursor-pointer group">
<input checked="" class="rounded border-outline-variant text-secondary-container focus:ring-secondary-container w-4 h-4 cursor-pointer" type="checkbox">
<span class="font-body-sm text-body-sm text-on-surface group-hover:text-primary transition-colors">Email Notifications</span>
</label>
<label class="flex items-center gap-sm cursor-pointer group">
<input class="rounded border-outline-variant text-secondary-container focus:ring-secondary-container w-4 h-4 cursor-pointer" type="checkbox">
<span class="font-body-sm text-body-sm text-on-surface group-hover:text-primary transition-colors">SMS Alerts</span>
</label>
</div>
</div>
<div>
<h3 class="font-label-bold text-label-bold text-on-surface mb-xs border-b border-outline-variant/30 pb-xs">Buyer Messages</h3>
<div class="space-y-xs mt-sm">
<label class="flex items-center gap-sm cursor-pointer group">
<input checked="" class="rounded border-outline-variant text-secondary-container focus:ring-secondary-container w-4 h-4 cursor-pointer" type="checkbox">
<span class="font-body-sm text-body-sm text-on-surface group-hover:text-primary transition-colors">Email Notifications</span>
</label>
<label class="flex items-center gap-sm cursor-pointer group">
<input checked="" class="rounded border-outline-variant text-secondary-container focus:ring-secondary-container w-4 h-4 cursor-pointer" type="checkbox">
<span class="font-body-sm text-body-sm text-on-surface group-hover:text-primary transition-colors">Push Notifications</span>
</label>
</div>
</div>
</div>
</section>
<!-- Seller Preferences -->
<section class="bg-surface-container-lowest rounded-lg shadow-[0_2px_10px_rgba(0,0,0,0.02)] p-md border border-outline-variant/30">
<h2 class="font-h3 text-h3 text-on-surface mb-md flex items-center gap-xs">
<span class="material-symbols-outlined text-secondary-container" data-icon="storefront">storefront</span>
                            Seller Preferences
                        </h2>
<div class="space-y-sm">
<div class="flex flex-col gap-base">
<label class="font-label-bold text-label-bold text-on-surface">Default Shipping Method</label>
<div class="relative">
<select class="w-full bg-surface-bright border border-outline-variant rounded px-sm py-xs font-body-md text-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none appearance-none cursor-pointer">
<option>Standard Ground (3-5 Days)</option>
<option>Expedited Freight</option>
<option>Local Pickup Only</option>
</select>
<span class="material-symbols-outlined absolute right-sm top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant" data-icon="expand_more">expand_more</span>
</div>
</div>
<div class="flex flex-col gap-base mt-sm">
<label class="font-label-bold text-label-bold text-on-surface">Tax Identification Number (TIN)</label>
<input class="w-full bg-surface-bright border border-outline-variant rounded px-sm py-xs font-body-md text-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-all" type="text" value="XX-XXXX482">
<p class="font-body-sm text-body-sm text-on-surface-variant text-xs mt-1">Used for annual 1099-K reporting.</p>
</div>
<div class="pt-md mt-auto flex justify-end">
<button class="bg-secondary-container text-on-secondary font-label-bold text-label-bold py-xs px-md rounded-lg hover:bg-secondary transition-colors shadow-sm">
                                    Save Preferences
                                </button>
</div>
</div>
</section>
</div>
</div>
<!-- Footer Spacing -->
<div class="h-lg"></div>
</div>
</main>
</body></html>