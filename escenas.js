// Un paisaje por libro. Lienzo de 600x520; los fondos se repiten a los lados.
// Cada paisaje necesita un <path id="road">: ahí se ubican solos los 10 puntos.
{
const repetir = (color, d) => `<g fill="${color}" stroke="${color}">` +
  [-1200, -600, 0, 600, 1200].map(x => `<path transform="translate(${x})" d="${d}"/>`).join('') + '</g>';
const camino = (color, d) => `<path id="road" d="${d}" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round"/>`;
const en = (puntos, dibujo) => puntos.map(([x, y, s = 1]) => `<g transform="translate(${x} ${y}) scale(${s})">${dibujo}</g>`).join('');

// Caminante encapuchado con mochila y bastón
const caminante = (x, claro, oscuro, s = 1) => `<g transform="translate(${x}) scale(${s})">
  <path d="M13 2 L17 -40" stroke="#4a2c17" stroke-width="3" stroke-linecap="round"/>
  <path d="M-7 1 h7 v-8 h-7Z M2 1 h7 v-8 h-7Z" fill="#4a2c17"/>
  <path d="M-13 -5 C-12 -22 -8 -31 1 -34 C10 -30 12 -18 13 -5Z" fill="${claro}"/>
  <path d="M-13 -5 C-12 -22 -8 -31 1 -34 C-3 -24 -3 -14 -2 -5Z" fill="${oscuro}"/>
  <circle cx="3" cy="-35" r="7" fill="#f0c394"/><path d="M-7 -30 C-9 -42 -2 -49 11 -47 C5 -43 3 -38 1 -29Z" fill="${oscuro}"/>
  <path d="M-20 -24 h10 v13 h-10Z" fill="#7b4a22"/></g>`;

const arbolDorado = `<path d="M-2.5 0 L-1.5 -34 H1.5 L2.5 0Z" fill="#e9e3ee"/><circle cy="-44" r="17" fill="#c97a2b"/><circle cx="-9" cy="-36" r="11" fill="#c97a2b"/><circle cx="6" cy="-47" r="14" fill="#f3b04a"/><circle cx="10" cy="-37" r="10" fill="#f3b04a"/><circle cx="9" cy="-52" r="6" fill="#ffd47d"/>`;
const arbolSeco = `<path d="M-4 0 L-2 -24 L-13 -38 L-11 -39 L-2 -30 L-3 -48 L-8 -58 L-6 -59 L-1 -50 L3 -62 L5 -61 L2 -44 L12 -54 L13 -52 L3 -36 L5 0Z" fill="#1d1430"/>`;
const casa = (x, y, w, h) => `<path fill="#fff1df" d="M${x} ${y} h${w} v${h} h${-w}Z"/><path fill="#d99a86" d="M${x} ${y} h${w * .38} v${h} h${-w * .38}Z"/>`;

window.ESCENAS = {
'la-comunidad-del-anillo': {
  titulo: 'Tres caminantes en un sendero hacia un lago con una gran cascada, entre árboles dorados y montañas nevadas',
  cielo: 'linear-gradient(#2f3478,#8d5f9c 48%,#f2a58f 78%,#ffd2a8)',
  tema: {bg: '#20234f', panel: '#2e3268', line: '#545a9c', soft: '#c3c4e6', sun: '#ffc27a'},
  caminantes: caminante(-2, '#4c8a5a', '#2c5c3d', .8) + caminante(-26, '#c9a04a', '#8d6a28', .8) + caminante(24, '#5b7fb8', '#36538a'),
  dibujo: `
  <g fill="#fff3d9"><circle cx="70" cy="70" r="2"/><circle cx="150" cy="30" r="1.6"/><circle cx="215" cy="95" r="1.6"/><circle cx="330" cy="45" r="2"/><circle cx="560" cy="60" r="2"/><circle cx="-90" cy="60" r="2"/><circle cx="690" cy="110" r="1.8"/><circle cx="-190" cy="120" r="1.8"/><circle cx="800" cy="50" r="2"/><circle cx="400" cy="20" r="1.5"/></g>
  <path fill="#fff3d9" d="M508 60 A44 44 0 1 0 540 134 A36 36 0 1 1 508 60Z"/>
  ${repetir('#8f6aa6', 'M0 320 L70 262 L120 296 L190 232 L250 290 L330 240 L390 292 L460 236 L530 288 L600 320 V900 H-1Z')}
  <path fill="#5767ad" d="M-30 430 L112 200 L152 252 L212 118 L268 226 L300 214 L336 232 L408 92 L474 236 L510 206 L640 430Z"/>
  <path fill="#3b4688" d="M-30 430 L112 200 L104 268 L128 320 L100 430Z M212 118 L204 196 L228 262 L196 330 L214 430 L110 430 L152 252Z M408 92 L398 178 L424 250 L392 330 L410 430 L322 430 L336 232Z M510 206 L506 280 L530 430 L470 430 L474 236Z"/>
  <path fill="#fdf0f0" d="M212 118 L246 184 L232 174 L220 200 L206 172 L192 190 L181 192Z M408 92 L442 166 L426 156 L412 188 L396 154 L380 174 L369 167Z M112 200 L136 232 L122 228 L110 246 L92 233Z"/>
  <path fill="#bfc0e4" d="M212 118 L206 172 L192 190 L181 192Z M408 92 L396 154 L380 174 L369 167Z M112 200 L104 236 L92 233Z"/>
  <path fill="#cfe9f7" d="M284 220 L316 222 C322 280 326 330 340 400 H262 C278 330 282 280 284 220Z"/>
  <path fill="#ffffff" d="M292 221 L299 221 C300 290 298 340 292 400 H280 C290 340 293 280 292 221Z M308 222 L312 222 C314 290 320 350 326 400 H314 C308 340 308 280 308 222Z"/>
  ${repetir('#3a5f7a', 'M0 402 C80 352 170 356 230 392 S400 392 440 372 S560 366 600 402 V900 H-1Z')}
  <path fill="#7fb9d6" d="M196 404 C230 384 380 384 424 402 C400 420 240 424 196 404Z"/>
  <g fill="#eaf6fb"><ellipse cx="282" cy="396" rx="26" ry="8"/><ellipse cx="318" cy="394" rx="28" ry="9"/><ellipse cx="300" cy="388" rx="20" ry="9"/></g>
  <g fill="#15183a"><path d="M66 368 C70 354 78 350 90 351 L112 350 C118 340 122 332 130 328 L133 322 L136 328 C142 332 146 338 147 343 L141 345 L134 341 C130 350 128 356 126 360 L130 386 H126 L120 366 L92 366 L82 386 H78 L82 364 C76 362 72 366 66 368Z"/><path d="M88 356 C90 336 94 322 104 312 C114 316 116 334 114 352Z"/></g>
  ${en([[24, 418, .9], [188, 396, .7], [470, 392, .8], [506, 398, 1], [548, 400, .85], [-60, 412, .9], [-120, 398, .8], [-190, 392, .9], [660, 396, .9], [720, 392, .8], [790, 392, .9]], arbolDorado)}
  ${repetir('#254767', 'M0 462 C110 428 220 436 320 458 S500 440 600 462 V900 H-1Z')}
  ${camino('#f0cf9c', 'M50 500 C190 512 420 510 470 488 S420 456 330 458 S150 456 160 434 S230 418 268 408')}
  <path fill="#5a3316" d="M276 402 C290 410 312 410 328 401 L322 413 C312 418 292 418 284 414Z"/><path fill="#a8703c" d="M276 402 C290 410 312 410 328 401 L327 404 C312 413 290 413 278 405Z"/>
  ${en([[96, 470, 1.15], [556, 488, 1.35], [16, 474, 1], [-80, 486, 1.3], [-150, 474, 1.1], [660, 480, 1.2], [740, 488, 1.3]], arbolDorado)}`
},

'las-dos-torres': {
  titulo: 'Dos caminantes entre una torre negra y una torre pálida que brilla, bajo una tormenta',
  cielo: 'linear-gradient(#4a3a78,#8d79ad 50%,#d3d79a 82%,#e8eaa6)',
  tema: {bg: '#261b3d', panel: '#372a55', line: '#604f88', soft: '#c9bfe0', sun: '#d6e36e'},
  caminantes: caminante(-16, '#7c8a4a', '#525e2c', .92) + caminante(12, '#4f8f8a', '#2c605e'),
  dibujo: `
  <g fill="#5d4b8c"><path d="M-260 70 C-230 30 -170 36 -150 58 C-120 30 -60 34 -40 64 C-20 60 0 70 0 86 H-280 C-284 78 -274 70 -260 70Z"/><path d="M190 58 C210 18 270 16 292 46 C322 22 372 30 384 60 C410 58 424 72 422 86 H176 C168 72 176 60 190 58Z"/><path d="M640 84 C660 44 720 42 742 72 C772 48 822 56 834 86 C860 84 874 98 872 112 H626 C618 98 626 86 640 84Z"/></g>
  <path fill="#f4f8c4" d="M300 86 L278 150 L296 148 L276 214 L322 136 L303 138 L324 86Z"/>
  ${repetir('#a58fb4', 'M0 330 L50 290 L110 318 L180 262 L240 312 L300 280 L360 316 L430 266 L500 312 L550 286 L600 330 V900 H-1Z')}
  <path fill="#6d5a94" d="M330 440 L372 350 L398 338 L410 300 L436 312 L470 298 L504 312 L520 344 L556 360 L600 440Z"/>
  <path fill="#54427a" d="M330 440 L372 350 L398 338 L410 300 L424 340 L408 380 L420 440Z"/>
  <path fill="#e7ecc9" d="M424 330 L432 190 L422 176 L420 140 L432 152 L438 128 L450 146 L460 116 L470 146 L482 128 L488 152 L500 140 L498 176 L488 190 L496 330Z"/>
  <path fill="#a9b78e" d="M424 330 L432 190 L422 176 L420 140 L432 152 L438 128 L448 146 L446 190 L444 330Z"/>
  <g fill="#7fae3e"><path d="M456 216 q6 -12 12 0 v14 h-12Z M472 256 q5 -10 10 0 v12 h-10Z M450 270 q5 -10 10 0 v12 h-10Z M456 172 q5 -8 10 0 v9 h-10Z"/></g>
  <path fill="#1b1230" d="M88 420 L100 210 L92 192 L84 108 L104 160 L112 92 L126 156 L140 92 L148 160 L168 108 L160 192 L152 210 L166 420Z"/>
  <path fill="#3a2b5c" d="M126 156 L140 92 L148 160 L168 108 L160 192 L152 210 L166 420 H132 L128 210Z"/>
  <g fill="#d6e36e"><path d="M112 226 h5 v14 h-5Z M136 252 h5 v14 h-5Z M114 290 h5 v14 h-5Z M138 322 h5 v14 h-5Z M122 182 h7 v12 h-7Z"/></g>
  ${repetir('#523f7c', 'M0 408 C90 372 180 392 260 408 S420 376 480 386 S570 384 600 408 V900 H-1Z')}
  <g fill="#1b1230"><path d="M28 412 C60 398 200 398 228 412 V424 C190 412 70 412 28 424Z"/><path d="M36 398 h8 v20 h-8Z M70 392 h8 v20 h-8Z M176 392 h8 v20 h-8Z M212 398 h8 v20 h-8Z"/></g>
  ${en([[-30, 420], [-80, 408, .9], [-130, 416, 1.1], [-200, 408], [30, 432, .8], [560, 404, .9], [596, 412, 1.1], [650, 416], [720, 402, .9], [790, 408, 1.1], [300, 404, .7], [336, 400, .55]], arbolSeco)}
  <g transform="translate(262 418)"><path fill="#33401f" d="M-10 0 L-7 -26 C-13 -44 -11 -62 -8 -72 L-28 -92 L-24 -94 L-12 -84 L-14 -106 L-9 -106 L-3 -86 L2 -110 L7 -109 L7 -86 L20 -102 L23 -99 L12 -74 C15 -60 14 -44 9 -28 L15 0 H5 L1 -24 L-1 0Z"/><path fill="#33401f" d="M-9 -58 L-26 -44 L-30 -28 L-25 -28 L-20 -40 L-7 -48Z M11 -58 L26 -52 L36 -62 L38 -58 L27 -45 L10 -48Z"/><g fill="#7f9440"><circle cx="-24" cy="-96" r="8"/><circle cx="-11" cy="-108" r="10"/><circle cx="5" cy="-112" r="11"/><circle cx="21" cy="-103" r="8"/></g><circle cx="-3" cy="-66" r="2" fill="#e8eaa6"/><circle cx="6" cy="-66" r="2" fill="#e8eaa6"/></g>
  <path fill="#1b1230" d="M438 392 v-20 q12 -20 24 0 v20Z"/><path fill="#b8d25a" d="M443 392 v-17 q7 -13 14 0 v17Z"/>
  ${repetir('#37285a', 'M0 466 C120 432 250 456 350 466 S520 440 600 466 V900 H-1Z')}
  ${camino('#cdbfa2', 'M50 500 C200 512 330 508 336 484 S140 474 146 446 S290 446 380 440 S470 424 450 392')}
  ${en([[96, 476, 1.1], [548, 490, 1.4], [500, 474, .9], [-60, 486, 1.4], [-140, 474, 1.1], [650, 480, 1.2], [740, 490, 1.4]], arbolSeco)}`
},

'el-retorno-del-rey': {
  titulo: 'Dos caminantes en un sendero que sube a un volcán en erupción, con una ciudad blanca a lo lejos y águilas en el cielo',
  cielo: 'linear-gradient(#4a1020,#b32d22 45%,#f27a2e 75%,#ffb85c)',
  tema: {bg: '#2a1015', panel: '#42191d', line: '#7b3a35', soft: '#e6c0b0', sun: '#ffb347'},
  caminantes: caminante(-16, '#b98a4a', '#7d5a2a', .92) + caminante(12, '#8fa3a0', '#5c706f'),
  dibujo: `
  <g fill="#6b1a22"><circle cx="300" cy="106" r="38"/><circle cx="262" cy="82" r="34"/><circle cx="340" cy="74" r="42"/><circle cx="292" cy="44" r="46"/><circle cx="370" cy="26" r="48"/><circle cx="236" cy="22" r="42"/><circle cx="310" cy="-10" r="56"/><circle cx="420" cy="-20" r="54"/></g>
  <g fill="#3f101b"><circle cx="318" cy="116" r="24"/><circle cx="322" cy="78" r="30"/><circle cx="270" cy="54" r="27"/><circle cx="338" cy="32" r="34"/><circle cx="282" cy="6" r="32"/><circle cx="380" cy="-14" r="38"/></g>
  ${repetir('#a03527', 'M0 336 L60 284 L104 316 L160 270 L226 322 L300 290 L372 322 L440 262 L496 312 L548 280 L600 336 V900 H-1Z')}
  <path fill="#d98a72" d="M-60 420 L-20 350 L20 326 L60 300 L84 330 L128 362 L170 420Z"/><path fill="#b8614f" d="M-60 420 L-20 350 L20 326 L30 360 L10 420Z"/>
  ${casa(-2, 384, 124, 20)}${casa(8, 366, 104, 20)}${casa(18, 348, 84, 20)}${casa(28, 331, 64, 19)}${casa(38, 315, 44, 18)}${casa(46, 300, 28, 17)}
  <path fill="#fff1df" d="M54 302 L56 262 L60 242 L64 262 L66 302Z"/><path fill="#d99a86" d="M54 302 L56 262 L60 242 L60 302Z"/>
  <g fill="#8a3b36"><path d="M56 404 v-10 q5 -8 10 0 v10Z M30 384 v-7 q4 -6 8 0 v7Z M80 366 v-7 q4 -6 8 0 v7Z M44 348 v-7 q4 -6 8 0 v7Z M66 331 v-6 q3 -5 6 0 v6Z"/></g>
  <path fill="#260b14" d="M504 400 L512 262 L505 250 L509 212 L516 232 L521 186 L527 150 L533 186 L538 232 L545 212 L549 250 L542 262 L552 400Z"/><path fill="#4a1720" d="M527 150 L533 186 L538 232 L545 212 L549 250 L542 262 L552 400 H530Z"/>
  <g fill="#ff8a2a"><path d="M519 270 h4 v11 h-4Z M532 300 h4 v11 h-4Z M517 330 h4 v11 h-4Z M524 236 h5 v9 h-5Z"/></g>
  <path fill="#54202a" d="M96 440 C176 380 222 270 256 146 L274 154 L292 146 L314 156 L338 144 C376 270 430 380 512 440Z"/>
  <path fill="#35121d" d="M96 440 C176 380 222 270 256 146 L274 154 C262 230 282 270 254 330 C240 370 250 400 236 440Z"/>
  <path fill="#ffd35a" d="M256 146 L274 154 L292 146 L314 156 L338 144 L326 132 L268 132Z"/>
  <path fill="#ff7421" d="M312 152 L334 146 C340 190 360 214 356 250 C354 280 392 300 394 340 C396 366 384 372 380 356 C376 320 338 306 336 268 C336 226 316 200 312 152Z M264 150 L278 153 C280 180 268 200 270 226 C270 238 260 238 259 226 C258 200 268 180 264 150Z"/>
  <path fill="#ffd35a" d="M320 151 L329 148 C334 190 351 220 347 250 C346 280 384 306 386 340 C370 300 342 300 342 266 C342 226 324 196 320 151Z"/>
  <g fill="#ffd35a"><circle cx="222" cy="130" r="3"/><circle cx="246" cy="106" r="2.5"/><circle cx="386" cy="122" r="3"/><circle cx="366" cy="100" r="2.2"/><circle cx="404" cy="160" r="2.4"/><circle cx="204" cy="172" r="2.2"/></g>
  <g class="vuela" fill="#2b0c15"><path d="M96 140 C112 118 134 116 150 132 C156 126 164 126 170 131 C184 112 208 110 226 128 C206 126 192 134 178 146 L186 156 L164 152 C156 152 150 148 146 144 C132 134 114 132 96 140Z"/><path d="M440 90 C450 76 464 75 474 85 C478 81 483 81 487 84 C496 72 511 71 523 82 C510 81 501 86 492 94 L497 100 L483 98 C478 98 474 95 472 92 C463 86 451 85 440 90Z"/></g>
  ${repetir('#5e2424', 'M0 412 C80 392 160 402 240 420 S420 410 480 398 S570 398 600 412 V900 H-1Z')}
  ${repetir('#3d171d', 'M0 466 C130 440 230 450 330 468 S510 444 600 466 V900 H-1Z')}
  <path fill="#1d0a10" d="M290 326 v-16 q10 -18 20 0 v16Z"/><path fill="#ffb347" d="M295 326 v-13 q5 -11 10 0 v13Z"/>
  ${camino('#e3a77b', 'M50 500 C200 512 420 508 446 484 S210 468 196 442 S390 420 372 388 S252 376 262 352 S292 340 300 326')}
  <g fill="#1d0a10"><path d="M84 478 l10 -26 l9 12 l8 -20 l14 34Z M520 492 l12 -34 l10 16 l10 -24 l18 42Z M-90 480 l12 -34 l10 16 l10 -24 l18 42Z M-230 474 l10 -26 l9 12 l8 -20 l14 34Z M660 478 l12 -34 l10 16 l10 -24 l18 42Z M800 474 l10 -26 l9 12 l8 -20 l14 34Z"/></g>`
},
};
// ---------- El Silmarillion ----------
const arbolLuz = (x, tronco, sombra, copa, brillo) => `<g transform="translate(${x} 392)">
  <circle cy="-190" r="128" fill="${brillo}" opacity=".16"/><circle cy="-190" r="100" fill="${brillo}" opacity=".2"/>
  <path fill="${tronco}" d="M-24 0 C-10 -30 -11 -66 -17 -98 L-46 -136 L-39 -141 L-13 -112 L-7 -160 H5 L10 -112 L36 -142 L43 -137 L15 -94 C9 -62 10 -30 24 0 C10 -5 -10 -5 -24 0Z"/>
  <g fill="${sombra}"><circle cx="-46" cy="-158" r="32"/><circle cx="-34" cy="-204" r="38"/><circle cx="4" cy="-228" r="40"/><circle cx="42" cy="-198" r="38"/><circle cx="50" cy="-156" r="30"/><circle cx="2" cy="-180" r="42"/></g>
  <g fill="${copa}"><circle cx="-36" cy="-168" r="24"/><circle cx="-22" cy="-212" r="29"/><circle cx="14" cy="-236" r="30"/><circle cx="48" cy="-206" r="28"/><circle cx="54" cy="-162" r="21"/><circle cx="12" cy="-188" r="32"/></g>
  <g fill="${brillo}"><circle cx="-30" cy="-176" r="8"/><circle cx="-14" cy="-222" r="10"/><circle cx="24" cy="-246" r="10"/><circle cx="56" cy="-214" r="9"/><circle cx="60" cy="-168" r="7"/><circle cx="20" cy="-198" r="11"/>
  <circle cx="-44" cy="-112" r="3"/><circle cx="-26" cy="-84" r="2.5"/><circle cx="30" cy="-104" r="3"/><circle cx="50" cy="-86" r="2.5"/><circle cx="-54" cy="-68" r="2"/><circle cx="36" cy="-52" r="2.5"/></g></g>`;
const barcoCisne = `<path fill="#fff" d="M-34 0 C-20 12 18 12 32 2 C34 -8 30 -16 36 -22 C40 -26 46 -24 48 -19 L42 -19 C38 -10 42 2 32 12 C16 22 -18 20 -34 0Z"/><path fill="#d7e6ee" d="M-34 0 C-20 12 18 12 32 2 L32 12 C16 22 -18 20 -34 0Z"/><path fill="#fff" d="M-2 0 L-2 -50 C16 -40 22 -18 18 -4Z"/><path fill="#c5dbe6" d="M-5 0 L-5 -44 C-20 -32 -24 -16 -22 -4Z"/>`;
const torre = (x, y, w, h, techo = '#dfe7f2', t2 = '#9fb0cc') => `<path fill="#fffaf0" d="M${x} ${y} h${w} v${h} h${-w}Z"/><path fill="#cfd3e6" d="M${x} ${y} h${w * .4} v${h} h${-w * .4}Z"/><path fill="${techo}" d="M${x - 3} ${y} L${x + w / 2} ${y - w * .9} L${x + w + 3} ${y}Z"/><path fill="${t2}" d="M${x - 3} ${y} L${x + w / 2} ${y - w * .9} L${x + w * .4} ${y}Z"/><path fill="#5c6a9c" d="M${x + w * .55} ${y + 8} h${w * .2} v8 h${-w * .2}Z"/>`;
const carpa = `<path fill="#3f6fa8" d="M-24 0 L0 -34 L24 0Z"/><path fill="#2a4f80" d="M-24 0 L0 -34 L-4 0Z"/><path fill="#152733" d="M-4 0 L2 -20 L9 0Z"/><path stroke="#2b3b46" stroke-width="2" d="M0 -30 V-58"/><path fill="#e9c65a" d="M1 -58 L22 -51 L1 -44Z"/>`;
const pinoNevado = `<path fill="#2d4a58" d="M0 0 L-14 0 L-6 -16 L-11 -16 L-4 -31 L-8 -31 L0 -50 L8 -31 L4 -31 L11 -16 L6 -16 L14 0Z"/><path fill="#f2f8fa" d="M0 -50 L8 -31 L2 -35 L-3 -31 L-8 -31Z M-4 -30 L-11 -16 L-3 -20 L4 -16 L11 -16 L4 -31Z"/>`;

Object.assign(window.ESCENAS, {
'silmarillion-1': {
  titulo: 'Dos caminantes hacia dos árboles gigantes de luz, uno plateado y otro dorado, frente a una montaña blanca junto al mar',
  cielo: 'linear-gradient(#0d4560,#23889a 55%,#a9e0c9)',
  tema: {bg: '#0b3646', panel: '#134b5e', line: '#37788b', soft: '#b5dbe0', sun: '#ffe27d'},
  caminantes: caminante(-14, '#f2efe2', '#b9b8c4', .95) + caminante(13, '#d9a441', '#9c6d22'),
  dibujo: `
  <g fill="#f4fff6"><circle cx="60" cy="60" r="2"/><circle cx="130" cy="24" r="1.6"/><circle cx="300" cy="30" r="2.2"/><circle cx="470" cy="22" r="1.6"/><circle cx="560" cy="70" r="2"/><circle cx="-80" cy="50" r="2"/><circle cx="-190" cy="110" r="1.6"/><circle cx="690" cy="40" r="2"/><circle cx="800" cy="100" r="1.8"/></g>
  ${repetir('#74bfc0', 'M0 330 L70 288 L130 316 L200 270 L270 318 L340 282 L410 320 L470 276 L540 312 L600 330 V900 H-1Z')}
  <path fill="#eaf6f4" d="M130 420 C200 350 250 230 284 120 L300 84 L318 124 C350 232 400 350 470 420Z"/><path fill="#a5cfd6" d="M130 420 C200 350 250 230 284 120 L300 84 C296 170 318 220 300 290 C290 340 306 380 296 420Z"/>
  <path fill="#1f8fa6" d="M-1400 372 H2000 V900 H-1400Z"/><path fill="#59b9c6" d="M-1400 372 H2000 V377 H-1400Z M20 390 h70 v3 h-70Z M-120 398 h90 v3 h-90Z M640 388 h80 v3 h-80Z M740 402 h60 v3 h-60Z"/>
  ${en([[30, 384, .7], [-90, 394, .9], [700, 390, .85]], barcoCisne)}
  ${repetir('#2c8a68', 'M0 442 C60 430 90 396 180 386 C260 378 350 378 430 388 C510 400 540 432 600 442 V900 H-1Z')}
  ${arbolLuz(182, '#8fa3b2', '#9fbdd0', '#dcedf5', '#ffffff')}
  ${arbolLuz(418, '#a9722c', '#dc9a2c', '#ffcf4f', '#fff3b0')}
  ${repetir('#1c6b5a', 'M0 466 C120 440 230 452 330 470 S510 444 600 466 V900 H-1Z')}
  ${camino('#f4e6b4', 'M50 500 C190 512 430 510 470 486 S350 462 250 456 S180 424 240 418 S310 412 300 392')}
  <g fill="#fff"><circle cx="90" cy="472" r="3"/><circle cx="102" cy="478" r="2.4"/><circle cx="530" cy="474" r="3"/><circle cx="545" cy="482" r="2.5"/><circle cx="516" cy="486" r="2.4"/></g><g fill="#ffd45c"><circle cx="78" cy="480" r="2.6"/><circle cx="556" cy="472" r="2.8"/><circle cx="116" cy="470" r="2.4"/><circle cx="-60" cy="480" r="3"/><circle cx="670" cy="478" r="3"/></g>`
},

'silmarillion-2': {
  titulo: 'Un caminante cruza una llanura nevada, entre carpas con banderas, hacia una fortaleza bajo tres picos negros que humean',
  cielo: 'linear-gradient(#18262f,#46707f 55%,#e4ddd0)',
  tema: {bg: '#1b2b34', panel: '#273d49', line: '#4f6e7c', soft: '#bfd3da', sun: '#ff9d85'},
  caminantes: caminante(0, '#3f78b8', '#28507f'),
  dibujo: `
  <g fill="#eef7fa"><circle cx="50" cy="50" r="2"/><circle cx="110" cy="110" r="1.6"/><circle cx="530" cy="40" r="2"/><circle cx="570" cy="120" r="1.6"/><circle cx="-70" cy="80" r="2"/><circle cx="-180" cy="40" r="1.8"/><circle cx="680" cy="70" r="2"/><circle cx="790" cy="30" r="1.8"/></g>
  <g fill="#2a3740"><circle cx="300" cy="70" r="30"/><circle cx="326" cy="42" r="34"/><circle cx="292" cy="14" r="38"/><circle cx="346" cy="-10" r="44"/><circle cx="172" cy="150" r="22"/><circle cx="154" cy="124" r="26"/><circle cx="178" cy="94" r="28"/><circle cx="430" cy="150" r="22"/><circle cx="452" cy="126" r="26"/><circle cx="436" cy="96" r="29"/></g>
  <g fill="#3b4b55"><circle cx="312" cy="56" r="18"/><circle cx="304" cy="22" r="22"/><circle cx="164" cy="128" r="14"/><circle cx="444" cy="126" r="14"/></g>
  ${repetir('#8fb0bb', 'M0 326 L60 282 L120 314 L180 262 L250 318 L320 276 L390 314 L450 268 L530 316 L600 326 V900 H-1Z')}
  <path fill="#262b36" d="M40 420 L160 178 L172 166 L184 178 L232 296 L288 104 L300 90 L314 104 L368 298 L418 178 L430 166 L442 178 L562 420Z"/>
  <path fill="#14171f" d="M40 420 L160 178 L172 166 C168 240 190 290 164 420Z M232 296 L288 104 L300 90 C296 180 322 250 292 420 H214Z M368 298 L418 178 L430 166 C424 240 446 300 424 420 H350Z"/>
  <g fill="#ff6b3d"><path d="M160 178 L172 166 L184 178 L178 188 L172 180 L166 190Z M288 104 L300 90 L314 104 L306 118 L300 108 L294 120Z M418 178 L430 166 L442 178 L436 188 L430 180 L424 190Z"/></g>
  <path fill="#0d0f15" d="M196 412 V350 L204 340 L212 350 V362 H226 V350 H236 V362 H250 V336 L262 318 L274 336 V350 H326 V336 L338 318 L350 336 V362 H364 V350 H374 V362 H388 V350 L396 340 L404 350 V412Z"/>
  <path fill="#ff6b3d" d="M282 400 V378 Q300 352 318 378 V400Z"/><path fill="#ffc27a" d="M290 400 V382 Q300 366 310 382 V400Z"/><path stroke="#0d0f15" stroke-width="2.5" d="M289 366 V400 M296 362 V400 M304 362 V400 M311 366 V400"/>
  <g fill="#ff9d5c"><path d="M259 340 h6 v10 h-6Z M335 340 h6 v10 h-6Z M202 356 h4 v8 h-4Z M394 356 h4 v8 h-4Z"/></g>
  ${repetir('#b4ced8', 'M0 408 C90 384 170 396 260 400 S430 390 490 384 S570 392 600 408 V900 H-1Z')}
  ${en([[40, 416, .8], [72, 424, .9], [540, 408, .8], [574, 418, 1], [-50, 418, .9], [-150, 412, 1], [660, 414, .9], [760, 410, 1]], pinoNevado)}
  ${en([[108, 436, .9], [500, 432, .85]], carpa)}
  ${repetir('#e2eff3', 'M0 466 C120 438 240 452 340 470 S520 446 600 466 V900 H-1Z')}
  ${camino('#7893a1', 'M50 500 C200 512 420 510 456 486 S260 470 190 456 S230 424 320 432 S330 414 300 402')}
  ${en([[84, 482, 1.1], [548, 488, 1.3], [-70, 486, 1.3], [-170, 480, 1.1], [668, 484, 1.2], [780, 488, 1.3]], pinoNevado)}`
},

'silmarillion-3': {
  titulo: 'Dos caminantes suben a una ciudad blanca en un valle verde rodeado de montañas, con un barco que lleva una estrella en el cielo',
  cielo: 'linear-gradient(#2c6cb0,#86c5e8 58%,#fde6d2)',
  tema: {bg: '#133a63', panel: '#1d4f80', line: '#477fb3', soft: '#c4dcf0', sun: '#ffc4cf'},
  caminantes: caminante(-14, '#c94f6d', '#8f3049', .95) + caminante(13, '#e9ecf5', '#a5adc8'),
  dibujo: `
  <g fill="#fff" opacity=".85"><path d="M40 150 C52 128 82 128 92 144 C108 132 130 140 132 156 H36 C32 154 34 151 40 150Z"/><path d="M-160 110 C-144 84 -108 86 -98 104 C-80 92 -56 100 -54 118 H-166 C-170 114 -166 110 -160 110Z"/><path d="M660 150 C676 124 712 126 722 144 C740 132 764 140 766 158 H654 C650 154 654 150 660 150Z"/></g>
  <g class="vuela"><g transform="translate(478 96)"><circle r="54" fill="#fffbe0" opacity=".28"/><circle r="34" fill="#fffbe0" opacity=".35"/></g><g transform="translate(470 104) scale(.95)">${barcoCisne}</g><path fill="#fffbe0" d="M478 24 L482 42 L500 46 L482 50 L478 70 L474 50 L456 46 L474 42Z"/></g>
  ${repetir('#8b97c6', 'M0 270 L60 196 L104 238 L170 158 L236 236 L300 184 L364 240 L430 166 L500 236 L548 192 L600 270 V900 H-1Z')}
  ${repetir('#eef1fb', 'M170 158 L196 189 L184 184 L172 200 L160 182 L146 187Z M430 166 L456 192 L444 188 L432 204 L420 186 L407 191Z M60 196 L78 213 L62 220 L46 213Z M548 192 L562 213 L548 220 L534 212Z')}
  ${repetir('#5f6da6', 'M0 372 L50 292 L96 332 L150 262 L214 350 L300 320 L386 350 L456 268 L508 334 L552 290 L600 372 V900 H-1Z')}
  ${repetir('#6fb56a', 'M0 408 C90 380 200 388 300 392 S500 384 600 408 V900 H-1Z')}
  <path fill="#a9a6b8" d="M150 424 C176 380 196 336 222 322 H378 C404 336 424 380 450 424Z"/><path fill="#847f9c" d="M150 424 C176 380 196 336 222 322 H262 C240 350 250 390 232 424Z"/>
  ${torre(232, 252, 20, 74)}${torre(348, 246, 20, 80)}${torre(262, 214, 20, 112)}${torre(320, 208, 20, 118)}${torre(284, 150, 32, 176, '#8fd0c4', '#5ba396')}
  <path fill="#fffaf0" d="M206 334 V300 h9 v7 h9 v-7 h9 v7 h9 v-7 h9 v7 h9 v-7 h9 v7 h9 v-7 h9 v7 h26 v-7 h9 v7 h9 v-7 h9 v7 h9 v-7 h9 v7 h9 v-7 h9 v7 h9 v-7 h9 V334Z"/><path fill="#cfd3e6" d="M206 334 V300 h9 v7 h9 v-7 h9 v7 h9 v27Z"/>
  <path fill="#5c4a63" d="M289 336 v-16 q11 -16 22 0 v16Z"/><path fill="#ffe2a6" d="M294 336 v-14 q6 -9 12 0 v14Z"/>
  ${repetir('#479150', 'M0 464 C120 438 230 448 330 468 S510 444 600 464 V900 H-1Z')}
  ${camino('#fbeecb', 'M50 500 C200 512 430 510 460 484 S230 466 182 446 S330 424 390 408 S250 384 262 362 S298 350 300 336')}
  ${en([[80, 470, .9], [108, 478, 1], [540, 476, 1.1], [566, 486, 1.2], [40, 408, .6], [70, 404, .6], [530, 402, .65], [-60, 478, 1.1], [-150, 470, 1], [670, 474, 1.1], [770, 480, 1.2]], `<path fill="#6b4a33" d="M-3 0 V-18 H3 V0Z"/><circle cy="-30" r="17" fill="#d987a0"/><circle cx="5" cy="-34" r="12" fill="#ffc4cf"/><circle cx="9" cy="-38" r="5" fill="#fff0f2"/>`)}`
},

'silmarillion-4': {
  titulo: 'Dos caminantes suben hacia un templo con cúpula en una isla, mientras una ola gigante se levanta detrás',
  cielo: 'linear-gradient(#54402a,#b98a4e 45%,#f3dca0)',
  tema: {bg: '#33260f', panel: '#4a3817', line: '#80662f', soft: '#e6d5aa', sun: '#7fe0d2'},
  caminantes: caminante(-14, '#6b4f9c', '#46316e', .95) + caminante(13, '#2f8f86', '#1b5f59'),
  dibujo: `
  <g fill="#6b5030"><path d="M-240 60 C-210 24 -150 30 -130 54 C-100 26 -40 30 -20 60 C0 58 20 70 20 84 H-260 C-264 74 -254 62 -240 60Z"/><path d="M400 50 C424 10 486 12 506 42 C540 18 596 26 610 58 C634 56 650 70 648 84 H384 C378 70 386 54 400 50Z"/></g>
  ${repetir('#1d6f78', 'M0 250 C70 220 120 110 230 74 C320 46 430 60 470 120 C492 158 470 190 436 186 C452 160 432 134 396 136 C350 140 350 200 410 230 C470 256 540 256 600 250 V900 H-1Z')}
  ${repetir('#3f9da0', 'M40 262 C110 230 150 140 240 104 C300 82 360 84 396 100 C330 96 270 116 230 160 C190 204 150 250 90 270Z M150 280 C200 240 220 180 280 150 C310 136 340 132 360 134 C320 160 316 200 340 236 C300 210 260 230 220 280Z')}
  ${repetir('#f1fbf6', 'M108 178 C146 118 188 86 230 74 C320 46 430 60 470 120 C492 158 470 190 436 186 C446 178 448 170 444 162 C458 164 464 150 456 138 C446 146 436 138 440 126 C426 128 418 118 424 108 C408 112 400 104 402 96 C384 102 376 94 374 88 C356 94 346 90 340 84 C318 92 306 90 300 86 C270 90 250 98 232 112 C216 108 206 116 204 126 C186 124 176 134 176 146 C158 144 148 152 146 164 C132 160 118 166 108 178Z')}
  ${repetir('#f1fbf6', 'M480 176 a5 5 0 1 0 .1 0Z M502 150 a4 4 0 1 0 .1 0Z M494 206 a3 3 0 1 0 .1 0Z M420 200 a4 4 0 1 0 .1 0Z M520 184 a3 3 0 1 0 .1 0Z')}
  <path fill="#2a7f86" d="M-1400 372 H2000 V900 H-1400Z"/><path fill="#8fd0c8" d="M-1400 372 H2000 V376 H-1400Z M-160 396 h100 v3 h-100Z M660 392 h100 v3 h-100Z M-60 416 h60 v3 h-60Z M610 412 h60 v3 h-60Z"/>
  ${en([[-110, 384, .6], [690, 382, .6], [746, 396, .75]], `<path fill="#4a2f18" d="M-30 0 H32 L24 14 H-22Z"/><path fill="#fff3d6" d="M2 -2 V-46 C22 -36 26 -16 22 -2Z"/><path fill="#d9c08c" d="M-2 -2 V-40 C-18 -30 -22 -14 -20 -2Z"/>`)}
  <path fill="#9c7440" d="M60 430 C150 400 200 330 262 262 C284 240 316 240 338 262 C400 330 450 400 540 430Z"/><path fill="#75522b" d="M60 430 C150 400 200 330 262 262 C274 249 290 243 300 244 C284 290 306 340 270 430Z"/>
  <path fill="#efe6cf" d="M250 332 V286 H350 V332Z"/><path fill="#bfb394" d="M250 332 V286 H290 V332Z"/><path fill="#d7dfe6" d="M256 286 C256 236 344 236 344 286Z"/><path fill="#99a6b4" d="M256 286 C256 256 282 246 300 248 C286 258 282 272 284 286Z"/><path fill="#efe6cf" d="M244 284 H356 V292 H244Z M240 330 H360 V338 H240Z"/>
  <g fill="#8a7d60"><path d="M260 294 h6 v36 h-6Z M275 294 h6 v36 h-6Z M319 294 h6 v36 h-6Z M334 294 h6 v36 h-6Z"/></g>
  <path fill="#3b2a18" d="M289 338 v-26 q11 -16 22 0 v26Z"/><path fill="#ff9a4a" d="M294 338 v-22 q6 -10 12 0 v22Z"/>
  <g fill="#4b3a2c"><circle cx="302" cy="232" r="8"/><circle cx="310" cy="216" r="11"/><circle cx="300" cy="198" r="13"/><circle cx="314" cy="178" r="16"/></g>
  ${casa(116, 398, 26, 22)}${casa(146, 390, 20, 28)}${casa(436, 392, 24, 26)}${casa(464, 400, 28, 20)}
  <g fill="#b5533c"><path d="M112 398 L129 384 L146 398Z M143 390 L156 378 L169 390Z M433 392 L448 379 L463 392Z M460 400 L478 387 L496 400Z"/></g>
  <path fill="#c79a55" d="M-60 520 C0 440 90 414 180 414 C260 414 350 420 420 414 C520 410 610 440 660 520 V900 H-60Z"/>
  <path fill="#a87b3e" d="M-60 520 C40 456 160 452 260 464 S470 446 560 462 C610 474 640 496 660 520 V900 H-60Z"/>
  ${camino('#fbe9b8', 'M50 500 C200 512 430 510 458 484 S230 466 184 444 S330 424 392 404 S240 382 256 358 S300 350 300 340')}
  ${en([[92, 474, 1], [540, 482, 1.15], [30, 484, .9], [566, 474, .8]], `<path fill="#7a5226" d="M-3 0 C0 -16 2 -32 8 -44 L12 -42 C7 -30 5 -14 4 0Z"/><path fill="#3f7d4a" d="M10 -44 C-4 -56 -18 -50 -22 -38 C-12 -44 -2 -44 10 -42Z M10 -44 C6 -62 16 -70 28 -68 C20 -60 16 -54 12 -43Z M10 -44 C24 -54 36 -46 38 -34 C30 -42 20 -42 10 -42Z M10 -44 C0 -38 -6 -28 -4 -18 C2 -30 8 -34 12 -42Z M10 -44 C22 -36 26 -26 22 -16 C18 -28 14 -34 9 -42Z"/>`)}`
},
});

// ---------- La biografía de Carpenter ----------
// Un profesor cualquiera, de sombrero, saco y valija con papeles
const profesor = `<path d="M-6 0 V-16 H0 V0Z M3 0 V-16 H9 V0Z" fill="#3a2c33"/><path d="M-9 1 h9 v-4 h-9Z M2 1 h9 v-4 h-9Z" fill="#1f1519"/><path d="M-11 -13 C-11 -28 -7 -35 2 -35 C11 -35 14 -28 13 -13Z" fill="#8a6a45"/><path d="M-11 -13 C-11 -28 -7 -35 2 -35 C-2 -28 -3 -20 -2 -13Z" fill="#664b2e"/><path d="M4 -35 L11 -34 L8 -22Z" fill="#fff4df"/><circle cx="4" cy="-41" r="6.5" fill="#f0c394"/><path d="M-8 -44 L15 -44 L14 -47 L10 -47 L9 -54 C4 -57 0 -56 -2 -53 L-3 -47 L-8 -47Z" fill="#4d3a45"/><path d="M-22 -14 h14 v11 h-14Z" fill="#b5533c"/><path d="M-22 -14 h14 v3.500 h-14Z" fill="#8d3b2a"/><path d="M-18 -14 v-3 h6 v3" fill="none" stroke="#5a2418" stroke-width="1.600"/>`;
const aguja = (x, y, w, h, p) => `<path fill="#f0cf94" d="M${x} ${y} h${w} v${h} h${-w}Z"/><path fill="#bd8c5c" d="M${x} ${y} h${w * .42} v${h} h${-w * .42}Z"/><path fill="#d9ab70" d="M${x - 2} ${y} L${x + w / 2} ${y - p} L${x + w + 2} ${y}Z"/><path fill="#a37048" d="M${x - 2} ${y} L${x + w / 2} ${y - p} L${x + w * .42} ${y}Z"/><path fill="#6b3a4a" d="M${x + w * .5} ${y + 10} h${w * .24} v16 h${-w * .24}Z"/>`;
const roble = `<path fill="#4a2a2c" d="M-7 0 C-3 -16 -4 -28 -6 -40 L-18 -52 L-14 -55 L-2 -44 L0 -62 H5 L6 -44 L18 -54 L21 -50 L8 -36 C6 -22 6 -12 10 0Z"/><g fill="#a8442f"><circle cx="-22" cy="-62" r="17"/><circle cx="-6" cy="-80" r="20"/><circle cx="17" cy="-74" r="19"/><circle cx="26" cy="-56" r="14"/><circle cx="0" cy="-60" r="17"/></g><g fill="#e07a3f"><circle cx="-16" cy="-67" r="12"/><circle cx="0" cy="-86" r="14"/><circle cx="21" cy="-79" r="13"/><circle cx="29" cy="-60" r="9"/><circle cx="5" cy="-64" r="12"/></g>`;
window.ESCENAS['biografia'] = {
  titulo: 'Un profesor con sombrero y valija camina desde un viejo molino hacia una ciudad universitaria de torres doradas al atardecer',
  cielo: 'linear-gradient(#5b2f5e,#cf6b72 52%,#ffd29a)',
  tema: {bg: '#3a1828', panel: '#53263b', line: '#8b4c65', soft: '#eacbd6', sun: '#ffd08a'},
  caminantes: profesor,
  dibujo: `
  <circle cx="452" cy="196" r="58" fill="#fff0c4"/>
  <g fill="#8d4668"><path d="M40 110 C52 86 88 86 98 104 C118 92 142 102 144 120 H34 C30 118 32 112 40 110Z"/><path d="M-190 90 C-172 60 -130 62 -118 84 C-96 70 -66 80 -64 102 H-196 C-200 98 -196 92 -190 90Z"/><path d="M690 100 C708 72 746 74 758 94 C780 82 808 92 810 112 H684 C680 108 684 102 690 100Z"/></g>
  <g class="vuela" fill="#3a1828"><path d="M150 176 q8 -9 15 0 q7 -9 15 0 q-8 -3 -15 5 q-7 -8 -15 -5Z M196 156 q7 -8 13 0 q6 -8 13 0 q-7 -3 -13 4 q-6 -7 -13 -4Z M176 206 q6 -7 11 0 q5 -7 11 0 q-6 -2 -11 4 q-5 -6 -11 -4Z"/></g>
  ${repetir('#b5607a', 'M0 336 C80 300 160 306 240 326 S420 296 500 312 S580 330 600 336 V900 H-1Z')}
  <g opacity=".75"><path fill="#a5587a" d="M120 400 V300 h12 V270 l7 -34 l7 34 V300 h22 v-18 h16 v18 h20 V400Z M400 400 V310 h22 v-26 l8 -40 l8 40 v26 h26 v-14 h18 v14 h20 V400Z"/></g>
  ${aguja(196, 270, 20, 120, 62)}${aguja(384, 262, 22, 130, 74)}
  <path fill="#f0cf94" d="M160 392 V318 H440 V392Z"/><path fill="#bd8c5c" d="M160 392 V318 H214 V392Z"/>
  <path fill="#d9ab70" d="M156 318 v-10 h8 v5 h9 v-5 h9 v5 h9 v-5 h9 v5 h9 v-5 h9 v5 h9 v-5 h9 v10Z M364 318 v-10 h9 v5 h9 v-5 h9 v5 h9 v-5 h9 v5 h9 v-5 h9 v5 h9 v-5 h8 v10Z"/>
  <path fill="#f0cf94" d="M246 392 V262 H354 V392Z"/><path fill="#bd8c5c" d="M246 392 V262 H282 V392Z"/>
  <path fill="#7f9aa6" d="M250 262 C250 186 350 186 350 262Z"/><path fill="#5b7685" d="M250 262 C250 214 276 200 300 205 C284 218 280 240 282 262Z"/><path fill="#f0cf94" d="M291 206 V184 H309 V206Z"/><path fill="#bd8c5c" d="M291 206 V184 H298 V206Z"/><path fill="#7f9aa6" d="M289 184 Q300 164 311 184Z"/><path fill="#d9ab70" d="M241 258 H359 V267 H241Z M241 306 H359 V312 H241Z"/>
  <g fill="#8f6040"><path d="M254 270 h5 v34 h-5Z M270 270 h5 v34 h-5Z M288 270 h5 v34 h-5Z M307 270 h5 v34 h-5Z M325 270 h5 v34 h-5Z M341 270 h5 v34 h-5Z"/></g>
  <g fill="#ffe9a8"><path d="M176 340 q6 -9 12 0 v18 h-12Z M226 340 q6 -9 12 0 v18 h-12Z M362 340 q6 -9 12 0 v18 h-12Z M388 340 q6 -9 12 0 v18 h-12Z M414 340 q6 -9 12 0 v18 h-12Z M260 326 q5 -8 10 0 v16 h-10Z M330 326 q5 -8 10 0 v16 h-10Z"/></g>
  <path fill="#4a2a2c" d="M286 392 V358 Q300 338 314 358 V392Z"/><path fill="#ffd98a" d="M291 392 V361 Q300 348 309 361 V392Z"/>
  ${repetir('#8c5a4a', 'M0 408 C90 384 200 390 300 390 S500 386 600 408 V900 H-1Z')}
  <path fill="#e8b98a" d="M46 430 V366 H98 V430Z"/><path fill="#a86b56" d="M46 430 V366 H66 V430Z"/><path fill="#7c3040" d="M40 368 L72 336 L104 368Z"/><path fill="#5a2030" d="M40 368 L72 336 L66 368Z"/><path fill="#b0705a" d="M88 366 V322 h9 V366Z"/><path fill="#ffe9a8" d="M74 380 h12 v13 h-12Z"/>
  <g fill="none" stroke="#4a2a2c"><circle cx="110" cy="412" r="22" stroke-width="5"/><path stroke-width="3" d="M110 390 V434 M88 412 H132 M94 396 L126 428 M126 396 L94 428"/></g>
  <path fill="#8fb4c4" d="M84 432 C110 422 160 426 172 436 C150 444 100 444 84 432Z"/>
  ${en([[506, 414, .9], [566, 420, 1.1], [-40, 416, 1], [-130, 410, .9], [660, 414, 1], [750, 410, .95]], roble)}
  ${repetir('#6a3d3c', 'M0 466 C120 440 240 452 330 470 S510 444 600 466 V900 H-1Z')}
  ${camino('#f6d9a4', 'M50 500 C200 512 430 510 462 484 S260 468 208 454 S330 432 392 420 S310 410 300 392')}
  ${en([[540, 490, 1.05], [-70, 488, 1.2], [670, 486, 1.15]], roble)}`
};


// ---------- Obras menores: el árbol de Niggle, la estrella y la herrería, el dragón y el auto amarillo ----------
const pintor = `<path d="M-7 0 V-14 H-1 V0Z M3 0 V-14 H9 V0Z" fill="#3b4a7a"/><path d="M-9 1 h9 v-4 h-9Z M2 1 h9 v-4 h-9Z" fill="#3a2418"/><path d="M-11 -10 C-11 -26 -7 -34 2 -34 C11 -34 14 -26 13 -10Z" fill="#f4f1e4"/><path d="M-11 -10 C-11 -26 -7 -34 2 -34 C-2 -26 -3 -18 -2 -10Z" fill="#cdc9b4"/><path d="M-4 -34 h13 v5 h-13Z" fill="#d8402f"/><path d="M-4 -31 L-13 -22 L-8 -20 L0 -29Z" fill="#a82d20"/><circle cx="4" cy="-40" r="6.500" fill="#f0c394"/><path d="M-8 -43 C-8 -53 12 -54 14 -44 C8 -46 0 -46 -8 -43Z" fill="#5a3f8c"/><path d="M12 -20 L20 -44" stroke="#7b4a22" stroke-width="2.500"/><path d="M18 -42 L20 -53 L23 -43Z" fill="#e0572f"/>`;
window.ESCENAS['obras-menores'] = {
  titulo: 'Un pintor camina hacia un árbol enorme con un cuadro al lado; en el prado hay una herrería, un auto amarillo y un dragón dormido, y una estrella brilla en el cielo',
  cielo: 'linear-gradient(#4fb3bf,#a9dccb 55%,#fff3c4)',
  tema: {bg: '#2e3a10', panel: '#435218', line: '#72863a', soft: '#dde6b8', sun: '#ffe14d'},
  caminantes: pintor,
  dibujo: `
  <g fill="#fff" opacity=".9"><path d="M430 96 C444 70 480 72 490 90 C508 78 532 88 534 106 H424 C420 104 422 98 430 96Z"/><path d="M-170 120 C-154 94 -116 96 -106 114 C-86 102 -60 110 -58 128 H-176 C-180 124 -176 120 -170 120Z"/><path d="M676 130 C692 104 728 106 738 124 C756 112 780 120 782 138 H670 C666 134 670 130 676 130Z"/></g>
  <g class="vuela"><circle cx="96" cy="120" r="46" fill="#fffbd8" opacity=".35"/><circle cx="96" cy="120" r="28" fill="#fffbd8" opacity=".45"/><path fill="#fff" d="M96 78 L103 112 L138 120 L103 128 L96 162 L89 128 L54 120 L89 112Z"/><path fill="#cfe3ee" d="M96 78 L89 112 L54 120 L89 128 L96 162Z"/></g>
  ${repetir('#8fc3b8', 'M0 330 L70 270 L130 312 L200 248 L262 306 L330 262 L400 312 L470 256 L540 306 L600 330 V900 H-1Z')}
  ${repetir('#a9c95a', 'M0 372 C70 330 150 336 220 366 S420 372 480 344 S570 344 600 372 V900 H-1Z')}
  <g transform="translate(64 29) scale(.92)"><path fill="#c9552c" d="M414 356 C408 334 424 318 448 322 C462 304 494 304 506 320 C526 316 546 326 552 342 C562 350 578 348 584 338 C590 352 578 366 560 364 L430 366 C420 366 416 362 414 356Z"/><path fill="#9c3a1f" d="M430 366 C440 352 470 348 500 352 C526 356 546 354 556 346 C562 352 570 354 576 352 C572 362 566 364 560 364Z"/><path fill="#e8893e" d="M446 324 l7 -12 l6 9 l8 -14 l8 10 l9 -13 l7 12 l9 -9 l5 13 l10 -6 l2 12 C500 314 466 312 446 324Z"/><path fill="#c9552c" d="M446 350 C428 340 404 342 390 350 C382 354 380 362 390 364 L440 366Z"/><path fill="#9c3a1f" d="M412 344 L406 332 L420 342Z M424 343 L422 330 L433 344Z"/><path fill="none" stroke="#3a1710" stroke-width="2" d="M400 352 q5 3 9 0"/><circle cx="386" cy="355" r="1.600" fill="#3a1710"/><path fill="#e8893e" d="M470 346 C474 326 496 322 516 334 C508 336 506 342 510 350 C498 344 486 346 482 352 C480 346 476 344 470 346Z"/></g>
  <g fill="#fff" transform="translate(64 29) scale(.92)"><circle cx="378" cy="340" r="3"/><circle cx="370" cy="330" r="4.500"/><circle cx="364" cy="316" r="6"/></g>
  <path fill="#f3e2bd" d="M26 392 V346 H92 V392Z"/><path fill="#c8ad7c" d="M26 392 V346 H50 V392Z"/><path fill="#8a4a2c" d="M18 350 L40 322 H80 L100 350Z"/><path fill="#66341d" d="M18 350 L40 322 H54 L50 350Z"/><path fill="#8f8a7c" d="M74 330 V302 H86 V334Z"/><path fill="#4a2a18" d="M58 392 V364 Q68 352 78 364 V392Z"/><path fill="#ff8a3c" d="M62 392 V368 Q68 360 74 368 V392Z"/><g fill="#e9efe0"><circle cx="82" cy="294" r="6"/><circle cx="88" cy="282" r="8"/><circle cx="82" cy="268" r="9"/></g>
  <path fill="#6f4526" d="M262 396 C282 372 284 340 276 306 L236 262 L246 254 L280 286 L282 236 H306 L312 280 L352 246 L361 255 L322 304 C316 340 322 372 344 396 C326 388 314 390 302 396 C290 390 278 388 262 396Z"/><path fill="#4d2e18" d="M262 396 C282 372 284 340 276 306 L236 262 L246 254 L280 286 L282 236 H292 C288 290 298 340 288 392 C280 390 272 392 262 396Z"/>
  <g fill="#4f8f36"><circle cx="212" cy="232" r="42"/><circle cx="236" cy="176" r="48"/><circle cx="296" cy="142" r="54"/><circle cx="358" cy="172" r="48"/><circle cx="386" cy="230" r="42"/><circle cx="300" cy="212" r="56"/></g>
  <g fill="#86bd45"><circle cx="224" cy="220" r="30"/><circle cx="250" cy="166" r="35"/><circle cx="310" cy="130" r="40"/><circle cx="370" cy="162" r="34"/><circle cx="394" cy="220" r="29"/><circle cx="314" cy="198" r="40"/></g>
  <g fill="#ffe14d"><path d="M232 208 q9 -11 18 0 q-9 11 -18 0Z M262 152 q9 -11 18 0 q-9 11 -18 0Z M318 114 q9 -11 18 0 q-9 11 -18 0Z M364 150 q9 -11 18 0 q-9 11 -18 0Z M390 212 q9 -11 18 0 q-9 11 -18 0Z M306 190 q9 -11 18 0 q-9 11 -18 0Z M338 222 q8 -10 16 0 q-8 10 -16 0Z M280 226 q8 -10 16 0 q-8 10 -16 0Z M196 244 q8 -10 16 0 q-8 10 -16 0Z"/></g>
  <path fill="#ffe14d" d="M222 300 q8 -10 16 0 q-8 10 -16 0Z M372 296 q8 -10 16 0 q-8 10 -16 0Z"/>
  ${repetir('#7fae3f', 'M0 412 C90 384 190 388 290 392 S500 384 600 412 V900 H-1Z')}
  <g><path stroke="#6f4526" stroke-width="4" fill="none" d="M356 412 L372 338 L390 412 M372 340 V400"/><path fill="#7b4a22" d="M346 344 H400 V390 H346Z"/><path fill="#fdf8e6" d="M350 348 H396 V386 H350Z"/><path fill="#6f4526" d="M371 384 V370 H375 V384Z"/><circle cx="373" cy="364" r="10" fill="#6fa83c"/><circle cx="376" cy="361" r="6" fill="#ffe14d"/></g>
  <g transform="translate(486 428)"><path fill="#f7c91f" d="M-44 -8 V-24 C-44 -30 -38 -32 -32 -32 H-6 L4 -22 H34 C42 -22 46 -16 46 -8Z"/><path fill="#c99a10" d="M-44 -8 V-16 H46 V-8Z"/><path stroke="#5a3f14" stroke-width="2.500" fill="none" d="M4 -22 L-2 -44"/><path fill="#d6f0f2" opacity=".8" d="M5 -24 L0 -43 L6 -43 L12 -24Z"/><path fill="#7a2f1c" d="M-36 -32 H-12 V-26 H-36Z"/><circle cx="43" cy="-17" r="4" fill="#fff8d0"/><g fill="#d8402f"><circle cx="-26" cy="-4" r="12"/><circle cx="28" cy="-4" r="12"/></g><g fill="#fdf3d0"><circle cx="-26" cy="-4" r="5"/><circle cx="28" cy="-4" r="5"/></g></g>
  ${repetir('#5c8f35', 'M0 466 C120 440 240 452 330 470 S510 444 600 466 V900 H-1Z')}
  ${camino('#fff0bd', 'M50 500 C200 512 430 510 456 486 S250 470 196 454 S320 436 372 426 S316 412 302 398')}
  <g fill="#fff"><circle cx="88" cy="470" r="3"/><circle cx="101" cy="478" r="2.500"/><circle cx="540" cy="480" r="3"/><circle cx="556" cy="488" r="2.500"/><circle cx="-60" cy="478" r="3"/><circle cx="670" cy="476" r="3"/><circle cx="-150" cy="470" r="3"/><circle cx="760" cy="482" r="3"/></g><g fill="#ff8fb0"><circle cx="76" cy="480" r="3"/><circle cx="116" cy="468" r="2.500"/><circle cx="526" cy="488" r="3"/><circle cx="570" cy="478" r="3"/><circle cx="-90" cy="484" r="3"/><circle cx="700" cy="486" r="3"/></g>`
};

// ---------- Grandes desafíos: varios libros juntos, 15 puntos ----------
const estrellas = (color, ps) => `<g fill="${color}">` + ps.map(([x, y, r = 1.8]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('') + '</g>';
const gema = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="46" fill="#dff8ff" opacity=".16"/><circle r="30" fill="#dff8ff" opacity=".28"/><path fill="#ffffff" d="M0 -20 L14 0 L0 20 L-14 0Z"/><path fill="#a9dcf5" d="M0 -20 L14 0 L0 4Z M0 20 L-14 0 L0 4Z"/><path fill="#ffffff" d="M0 -40 L3 -22 H-3Z M0 40 L3 22 H-3Z M-32 0 L-16 -3 V3Z M32 0 L16 -3 V3Z"/></g>`;
const pinito = `<path fill="#1b3a35" d="M0 0 L-13 0 L-6 -15 L-10 -15 L-4 -30 L-7 -30 L0 -48Z"/><path fill="#2c594c" d="M0 0 L13 0 L6 -15 L10 -15 L4 -30 L7 -30 L0 -48Z"/>`;
const vara = (x, y, s, madera, sombra, luz, punta) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-150" r="44" fill="${luz}" opacity=".18"/><circle cy="-150" r="27" fill="${luz}" opacity=".3"/><path fill="${madera}" d="M-5 0 L-4 -132 H4 L5 0Z"/><path fill="${sombra}" d="M-5 0 L-4 -132 H-1 V0Z"/>${punta}<ellipse cy="2" rx="17" ry="6" fill="#0d0918"/></g>`;

Object.assign(window.ESCENAS, {
'gran-anillos': {
  titulo: 'Cuatro caminantes hacia un anillo de oro gigante, de pie entre montañas nevadas al amanecer',
  cielo: 'linear-gradient(#22324f,#5d7f99 50%,#f7cf8d)',
  tema: {bg: '#1c2636', panel: '#2a384d', line: '#52677f', soft: '#c8d4e0', sun: '#ffcf62'},
  caminantes: caminante(-46, '#c9a04a', '#8d6a28', .75) + caminante(-26, '#4c8a5a', '#2c5c3d', .75) + caminante(-4, '#8a8f98', '#5d626b', 1) + caminante(20, '#5b7fb8', '#36538a', .85),
  dibujo: `
  ${estrellas('#fff6dc', [[50, 60, 2], [120, 30], [210, 70], [400, 40], [520, 80, 2], [570, 30], [-80, 70, 2], [-180, 40], [690, 60, 2], [790, 100]])}
  ${repetir('#7e9bb0', 'M0 330 L70 250 L130 300 L200 226 L262 296 L330 240 L400 300 L470 230 L540 296 L600 330 V900 H-1Z')}
  <path fill="#3f5872" d="M-40 430 L90 226 L130 270 L176 196 L262 430Z M340 430 L430 190 L474 262 L512 220 L640 430Z"/><path fill="#2f455d" d="M-40 430 L90 226 L84 300 L104 360 L90 430Z M176 196 L170 280 L190 350 L180 430 L120 430 L130 270Z M430 190 L424 280 L444 350 L436 430 H340Z M512 220 L506 300 L520 430 L470 430 L474 262Z"/>
  <path fill="#f7fafc" d="M176 196 L196 248 L184 240 L174 262 L164 240 L150 246Z M430 190 L456 233 L442 230 L430 254 L420 232 L411 241Z M90 226 L106 244 L92 252 L78 246Z M512 220 L528 246 L514 244 L500 234Z"/>
  <circle cx="300" cy="236" r="150" fill="#ffe08a" opacity=".22"/>
  <path fill="#e0a22c" fill-rule="evenodd" d="M300 110 a126 126 0 1 0 .1 0Z M300 140 a96 96 0 1 1 -.1 0Z"/>
  <path fill="#ffd968" fill-rule="evenodd" d="M300 110 a126 126 0 1 0 .1 0Z M300 122 a114 114 0 1 1 -.1 0Z"/>
  <path fill="#a86d14" fill-rule="evenodd" d="M300 133 a103 103 0 1 0 .1 0Z M300 140 a96 96 0 1 1 -.1 0Z"/>
  <path fill="none" stroke="#fff6cf" stroke-width="5" stroke-linecap="round" d="M196 190 A114 114 0 0 1 262 129"/>
  <g fill="none" stroke="#ff7a35" stroke-width="2.600" stroke-linecap="round"><path d="M206 292 q7 -9 11 2 q5 10 10 -1 M226 318 q8 -7 10 4 q4 9 11 0 M256 336 q9 -5 9 5 q3 8 12 2 M290 345 q8 -7 11 2 q4 8 11 -1 M326 342 q7 -8 11 0 q6 6 10 -4 M358 326 q5 -9 11 -2 q7 4 8 -6 M382 298 q3 -10 10 -4 q8 2 6 -8"/></g>
  ${repetir('#4b7663', 'M0 400 C80 372 180 366 300 366 S520 372 600 400 V900 H-1Z')}
  ${en([[40, 410, .9], [76, 402, .8], [540, 404, .85], [572, 414, 1], [-60, 408, 1], [-140, 398, .9], [660, 404, 1], [750, 398, .9]], pinito)}
  ${repetir('#2d5348', 'M0 466 C120 438 240 450 330 468 S510 442 600 466 V900 H-1Z')}
  ${camino('#f3dca0', 'M50 500 C200 514 440 512 476 486 S250 474 176 456 S250 430 380 428 S420 402 330 398 S296 384 300 368')}
  ${en([[84, 474, 1.1], [540, 490, 1.3], [-70, 486, 1.3], [670, 484, 1.2]], pinito)}`
},

'gran-silmarillion': {
  titulo: 'Dos caminantes hacia un acantilado, con tres joyas de luz: una en el cielo, una en el mar y una en el fuego de la tierra',
  cielo: 'linear-gradient(#17104a,#4a3f9c 55%,#b59be0)',
  tema: {bg: '#1b1446', panel: '#2a2160', line: '#574b9c', soft: '#cdc6ee', sun: '#a6ecff'},
  caminantes: caminante(-14, '#d8dcef', '#9aa2c9', .95) + caminante(13, '#b8434f', '#7f2733'),
  dibujo: `
  ${estrellas('#f3f0ff', [[40, 50, 2], [110, 110], [160, 40, 2.2], [210, 130], [400, 60], [460, 120, 2], [520, 40], [570, 100, 2], [-60, 90, 2], [-150, 40], [-220, 120], [670, 60, 2], [740, 130], [810, 40, 2]])}
  <path fill="#dff8ff" opacity=".13" d="M300 110 L200 372 H400Z"/>
  <g class="vuela">${gema(300, 104, 1.25)}</g>
  ${repetir('#7467b8', 'M0 340 L80 282 L140 320 L210 262 L280 318 L350 276 L420 322 L490 268 L550 316 L600 340 V900 H-1Z')}
  <path fill="#23559c" d="M-1400 380 H290 V900 H-1400Z"/><path fill="#6fa8dc" d="M-1400 380 H290 V384 H-1400Z M-200 404 h90 v3 h-90Z M20 396 h60 v3 h-60Z M130 402 h40 v3 h-40Z M-70 424 h70 v3 h-70Z"/>
  <path fill="#dff8ff" opacity=".25" d="M96 384 L40 460 H152Z"/>${gema(96, 418, .62)}
  <path fill="#3a2540" d="M330 900 V392 C400 372 520 366 640 372 L2000 380 V900Z"/>
  <path fill="#ff7a2c" d="M448 384 L470 400 L460 416 L492 432 L484 452 L520 470 L540 462 L516 444 L522 426 L494 410 L500 394 L486 382Z"/><path fill="#ffd257" d="M462 385 L482 400 L474 414 L503 430 L498 448 L522 463 L508 444 L512 428 L484 411 L490 396 L478 384Z"/>${gema(492, 414, .55)}
  <path fill="#6b5a86" d="M196 470 L222 392 L250 380 H346 L372 396 L410 470Z"/><path fill="#4f4169" d="M196 470 L222 392 L250 380 H280 L268 420 L282 470Z"/><path fill="#8f7fae" d="M222 392 L250 380 H346 L372 396Z"/>
  <path fill="#efeafd" d="M276 382 V338 H284 V382Z M316 382 V338 H324 V382Z"/><path fill="#c4bae6" d="M270 338 Q300 304 330 338 H320 Q300 320 280 338Z"/>
  ${repetir('#33265c', 'M0 470 C120 444 240 452 330 470 S510 448 600 470 V900 H-1Z')}
  ${camino('#d9cdf5', 'M50 500 C200 514 440 512 474 488 S260 482 206 466 S260 446 350 442 S372 420 300 416 S280 398 300 384')}
  <g fill="#8b7bd0"><path d="M80 480 l5 -18 l5 18Z M94 484 l4 -14 l4 14Z M536 486 l5 -20 l5 20Z M552 482 l4 -14 l4 14Z M-60 486 l6 -22 l6 22Z M670 484 l6 -22 l6 22Z"/></g>`
},

'gran-hobbit-anillos': {
  titulo: 'Dos caminantes vuelven a una casa con puerta redonda bajo una colina florida, en una mañana de primavera',
  cielo: 'linear-gradient(#6fc3dd,#c4e9dc 58%,#fff2c6)',
  tema: {bg: '#4a2611', panel: '#65381c', line: '#985f36', soft: '#f1d6b9', sun: '#ffd264'},
  caminantes: caminante(-15, '#c9a04a', '#8d6a28', .85) + caminante(10, '#d8402f', '#9d2a20', .9),
  dibujo: `
  <circle cx="486" cy="112" r="46" fill="#fffbe3"/>
  <g fill="#fff" opacity=".9"><path d="M60 120 C74 92 112 94 122 114 C142 100 168 112 170 132 H54 C50 128 52 122 60 120Z"/><path d="M-190 90 C-174 62 -134 64 -124 84 C-104 72 -76 82 -74 102 H-196 C-200 98 -196 90 -190 90Z"/><path d="M690 130 C706 102 744 104 754 124 C774 112 800 122 802 142 H684 C680 138 684 132 690 130Z"/></g>
  ${repetir('#9cc9c4', 'M0 320 C70 276 140 280 210 312 S360 270 430 296 S560 300 600 320 V900 H-1Z')}
  ${repetir('#a7cf6a', 'M0 372 C60 336 140 332 200 356 S430 360 500 338 S580 350 600 372 V900 H-1Z')}
  <path fill="#6fae45" d="M90 410 C130 280 220 216 300 214 C384 216 470 280 512 410Z"/><path fill="#558f36" d="M90 410 C130 280 220 216 300 214 C230 250 190 320 196 410Z"/>
  <path fill="#6b4425" d="M296 216 L292 176 L300 160 L309 176 L305 216Z"/><g fill="#d987a0"><circle cx="276" cy="146" r="25"/><circle cx="302" cy="126" r="29"/><circle cx="328" cy="148" r="24"/><circle cx="302" cy="156" r="25"/></g><g fill="#ffc4cf"><circle cx="284" cy="138" r="16"/><circle cx="310" cy="118" r="19"/><circle cx="334" cy="142" r="14"/><circle cx="306" cy="150" r="15"/></g>
  <path fill="#a8643a" d="M366 262 h16 v34 h-16Z"/><path fill="#7f4626" d="M366 262 h7 v34 h-7Z"/><g fill="#fff" opacity=".9"><circle cx="376" cy="250" r="6"/><circle cx="384" cy="238" r="8"/><circle cx="378" cy="222" r="10"/></g>
  <path fill="#f4e4c0" d="M196 402 C196 330 246 302 300 302 S404 330 404 402Z"/><path fill="#d3bd90" d="M196 402 C196 330 246 302 300 302 C250 322 232 356 232 402Z"/>
  <circle cx="300" cy="364" r="37" fill="#7b4a22"/><circle cx="300" cy="364" r="31" fill="#e6b325"/><path fill="#c2911a" d="M300 333 A31 31 0 0 0 300 395Z"/><path stroke="#a87812" stroke-width="2" d="M285 337 V391 M300 333 V395 M315 337 V391"/><circle cx="321" cy="364" r="3.500" fill="#5a3316"/>
  <g><circle cx="236" cy="366" r="16" fill="#7b4a22"/><circle cx="236" cy="366" r="12" fill="#fff0b0"/><circle cx="364" cy="366" r="16" fill="#7b4a22"/><circle cx="364" cy="366" r="12" fill="#fff0b0"/><path stroke="#7b4a22" stroke-width="2.500" d="M236 354 V378 M224 366 H248 M364 354 V378 M352 366 H376"/></g>
  ${repetir('#7fb34a', 'M0 416 C90 392 200 398 300 400 S500 392 600 416 V900 H-1Z')}
  <g fill="none" stroke="#a8764a" stroke-width="4" stroke-linecap="round"><path d="M110 424 V402 M136 420 V398 M162 418 V396 M188 416 V394 M104 410 L194 402 M412 416 V394 M438 418 V396 M464 420 V398 M490 424 V402 M406 402 L496 410"/></g>
  ${en([[126, 432], [172, 428], [428, 428], [476, 432], [60, 440], [540, 440], [-60, 440], [670, 440]], `<path stroke="#3f7d2c" stroke-width="2.500" d="M0 0 V-14 M9 1 V-10"/><circle cy="-17" r="5" fill="#d8402f"/><circle cx="9" cy="-13" r="4.500" fill="#fff"/><circle cy="-17" r="1.800" fill="#ffd264"/><circle cx="9" cy="-13" r="1.600" fill="#ffd264"/>`)}
  ${repetir('#55913a', 'M0 468 C120 444 240 454 330 472 S510 446 600 468 V900 H-1Z')}
  ${camino('#fbe5b3', 'M50 500 C200 514 440 512 476 488 S260 480 190 462 S250 440 380 438 S420 418 340 414 S298 410 300 402')}`
},

'gran-mayores': {
  titulo: 'Un caminante recorre un libro abierto gigante, del que se levantan una montaña con un dragón, una torre y un árbol de luz',
  cielo: 'linear-gradient(#3a4350,#8a93a0 55%,#f1dfc6)',
  tema: {bg: '#2a2f37', panel: '#3b424d', line: '#69727f', soft: '#d5dae1', sun: '#ffb469'},
  caminantes: caminante(0, '#c4553a', '#8a3524'),
  dibujo: `
  ${estrellas('#fff4e0', [[60, 50, 2], [140, 90], [230, 40], [380, 70, 2], [470, 36], [560, 90, 2], [-70, 80, 2], [-170, 50], [680, 50, 2], [780, 90]])}
  ${repetir('#b9b6b4', 'M0 350 C80 320 160 326 240 344 S420 318 500 332 S580 344 600 350 V900 H-1Z')}
  <path fill="#3c7f84" d="M56 412 L150 214 L172 196 L196 214 L270 412Z"/><path fill="#235a63" d="M56 412 L150 214 L172 196 C166 280 188 330 168 412Z"/><path fill="#fdf3cf" d="M150 214 L172 196 L196 214 L208 244 L194 234 L182 256 L170 234 L156 252 L140 236Z"/>
  <g transform="translate(118 176) scale(.62)" fill="#c23a2b"><path d="M-66 12 C-50 -4 -34 2 -18 6 C6 12 26 8 44 20 C62 32 80 22 92 34 C76 34 62 46 42 36 C22 28 2 32 -16 24 C-32 16 -44 14 -52 20 L-70 22 L-78 17Z"/><path d="M-14 10 C-8 -22 10 -46 42 -58 C36 -44 42 -36 50 -30 C38 -28 34 -20 36 -10 C26 -12 20 -4 20 14Z"/><path fill="#8a1f1a" d="M-20 10 C-26 -16 -20 -36 -2 -52 C-2 -38 4 -32 10 -28 C2 -22 0 -10 0 12Z"/></g>
  <path fill="#2b2536" d="M268 412 L280 214 L270 196 L264 130 L284 176 L292 104 L300 164 L308 104 L316 176 L336 130 L330 196 L320 214 L332 412Z"/><path fill="#4b4260" d="M300 164 L308 104 L316 176 L336 130 L330 196 L320 214 L332 412 H300Z"/><g fill="#ffb469"><path d="M290 230 h6 v14 h-6Z M308 262 h6 v14 h-6Z M288 300 h6 v14 h-6Z M306 334 h6 v14 h-6Z"/></g>
  <g transform="translate(150 118) scale(.75)">${arbolLuz(370, '#a9722c', '#dc9a2c', '#ffcf4f', '#fff3b0')}</g>
  <path fill="#5a2c22" d="M-20 470 L30 398 H570 L620 470 L640 900 H-40Z"/>
  <path fill="#fbf1d8" d="M0 900 V462 L44 392 C120 376 230 380 300 410 C370 380 480 376 556 392 L600 462 V900Z"/>
  <path fill="#e3d3ae" d="M300 410 C270 398 244 391 218 387 C262 420 284 460 290 900 H300Z M300 410 C322 401 340 394 360 390 C330 420 310 470 306 900 H300Z"/>
  <g stroke="#cbb98f" stroke-width="2.500" fill="none"><path d="M56 412 C110 402 160 402 206 410 M46 428 C80 422 110 420 140 421 M394 410 C440 402 490 402 544 412 M470 422 C500 421 530 424 554 428"/></g>
  <path fill="#f3e4c0" d="M0 520 V462 L44 392 L50 396 L10 464 V520Z M600 520 V462 L556 392 L550 396 L590 464 V520Z"/>
  ${camino('#c98a4e', 'M50 500 C200 514 440 512 484 488 S260 484 160 464 S230 440 380 442 S420 424 340 424 S298 422 300 412')}
  <path fill="#1a1522" d="M289 412 v-24 q11 -18 22 0 v24Z"/><path fill="#ffb469" d="M294 412 v-21 q6 -11 12 0 v21Z"/>`
},

'gran-varas': {
  titulo: 'Un caminante de blanco hacia un círculo de piedras con cinco varas que brillan bajo una aurora',
  cielo: 'linear-gradient(#0c0820,#2c1d5e 50%,#6a4ea0)',
  tema: {bg: '#150f26', panel: '#251b3f', line: '#56467f', soft: '#cfc6e8', sun: '#cdaaff'},
  caminantes: caminante(0, '#f1eefb', '#b9b1d6'),
  dibujo: `
  ${estrellas('#ffffff', [[30, 40, 2], [90, 90], [150, 24, 2.2], [240, 60], [330, 22, 2], [420, 80], [500, 30, 2], [570, 70, 2], [-60, 60, 2], [-130, 110], [-220, 40, 2], [660, 40, 2], [730, 100], [820, 50, 2]])}
  <g opacity=".5"><path fill="#4fe0b0" d="M-1200 190 C-800 90 -500 210 -200 130 C40 70 160 170 330 110 C520 50 700 160 1000 90 C1300 40 1500 120 1800 90 V170 C1500 200 1300 120 1000 180 C700 250 520 140 330 200 C160 250 40 150 -200 220 C-500 290 -800 180 -1200 270Z"/><path fill="#8f7bff" d="M-1200 270 C-800 180 -500 290 -200 220 C40 150 160 250 330 200 C520 140 700 250 1000 180 C1300 120 1500 200 1800 170 V210 C1500 240 1300 170 1000 226 C700 290 520 190 330 244 C160 290 40 200 -200 262 C-500 330 -800 224 -1200 306Z"/></g>
  ${repetir('#3d2d72', 'M0 350 L70 296 L130 330 L200 276 L266 326 L340 284 L410 330 L480 280 L546 326 L600 350 V900 H-1Z')}
  ${repetir('#2b2054', 'M0 402 C90 374 190 366 300 364 S510 374 600 402 V900 H-1Z')}
  <ellipse cx="300" cy="398" rx="196" ry="30" fill="#4a3a80"/><ellipse cx="300" cy="396" rx="168" ry="23" fill="#6a57a6"/><ellipse cx="300" cy="395" rx="60" ry="9" fill="#cdaaff" opacity=".6"/>
  ${vara(300, 378, 1.3, '#f4f1ff', '#bdb5dc', '#ffffff', '<path fill="#f4f1ff" d="M-4 -130 C-20 -142 -18 -164 -6 -174 L-9 -156 L0 -166 L9 -156 L6 -174 C18 -164 20 -142 4 -130Z"/><circle cy="-150" r="8" fill="#ffffff"/>')}
  ${vara(208, 388, 1.08, '#8e8a92', '#625e69', '#ffe6a6', '<path fill="none" stroke="#8e8a92" stroke-width="7" stroke-linecap="round" d="M0 -130 C-20 -140 -18 -168 2 -168 C18 -168 18 -148 6 -146"/><circle cx="1" cy="-152" r="7" fill="#ffe6a6"/>')}
  ${vara(392, 388, 1.08, '#8a5a32', '#613b1d', '#a8f08a', '<path fill="none" stroke="#8a5a32" stroke-width="6" stroke-linecap="round" d="M0 -130 L-13 -164 M0 -132 L12 -168 M-7 -148 L-18 -150 M7 -150 L19 -152"/><circle cy="-152" r="7" fill="#a8f08a"/><circle cx="-14" cy="-168" r="4" fill="#6fbf52"/><circle cx="13" cy="-172" r="4" fill="#6fbf52"/>')}
  ${vara(128, 402, .92, '#4c78c9', '#2f5296', '#7fc4ff', '<path fill="#4c78c9" d="M-4 -128 L-15 -146 L-8 -146 L0 -134 L8 -146 L15 -146 L4 -128Z"/><path fill="#c5e8ff" d="M0 -174 L10 -154 L0 -138 L-10 -154Z"/>')}
  ${vara(472, 402, .92, '#3557a8', '#22397a', '#7fc4ff', '<path fill="none" stroke="#3557a8" stroke-width="6" d="M0 -130 C-22 -136 -18 -168 0 -170 C18 -168 22 -136 0 -130Z"/><circle cy="-150" r="8" fill="#c5e8ff"/>')}
  <g><path fill="#8778b8" d="M70 416 V376 L82 366 L94 378 V418Z M506 418 V378 L518 366 L530 376 V416Z M160 420 V396 L170 390 L182 398 V421Z M418 421 V398 L430 390 L440 396 V420Z"/><path fill="#5c4d90" d="M70 416 V376 L82 366 V417Z M506 418 V378 L518 366 V417Z M160 420 V396 L170 390 V421Z M418 421 V398 L430 390 V421Z"/></g>
  ${repetir('#1f1740', 'M0 468 C120 444 240 452 330 470 S510 446 600 468 V900 H-1Z')}
  ${camino('#b9a4ea', 'M50 500 C200 514 440 512 478 488 S250 482 168 462 S240 436 380 440 S430 420 350 418 S296 412 300 398')}
  <g fill="#6a57a6"><path d="M80 482 l7 -20 l8 20Z M540 488 l8 -24 l9 24Z M-70 488 l8 -24 l9 24Z M672 486 l8 -22 l9 22Z"/></g>`
},
});
}
