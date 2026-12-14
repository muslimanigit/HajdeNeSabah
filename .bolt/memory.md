# Project memory

## Product intent & audience

- Faqje landing për fushatën **"Burrat e Sabahut"** (shqip) — ftesë për burrat që të marrin pjesë në namazin e sabahut në xhami.
- Publiku: meshkuj myslimanë shqiptarë; shpërndarja kryesore përmes WhatsApp-it, prandaj përvoja mobile është priority.
- Struktura: Hero → Pse ia vlen (ajete/hadithe) → Arsyetimet → Vlera e xhematit → Sfida 7-ditore → Ftesa në WhatsApp. Referencat (sunnah.com, quran.com) hapen si burime origjinale.

## Brand personality & voice

- Inkurajues dhe i ngrohtë, pa gjykuar; thekson vëllazërinë dhe përpikërinë.

## Visual design & UX direction

- Paletë: jeshile e errët, krem, ari i butë.
- Tipografi: Playfair Display (tituj) + Inter (tekst).
- Fotografí të xhamisë në agim dhe besimtarëve në xhami.
- Animacione të buta gjatë scroll-rit (reveal on scroll); layout njëkolonësh i përshtatur për celular.
- Butona dyfuntorë në hero që çojnë te motivimi dhe sfida.

## Decisions, constraints & rationale

- Sfida 7-ditore: progresi ruhet në `localStorage` në pajisjen e vizitorit, pa regjistrim; shirit vizual progresi (p.sh. 3/7) dhe mesazh urimi kur plotësohen të shtatë.
- Butoni i ftesës hap WhatsApp me mesazh të gatshëm + lidhjen e faqes.
- SEO/ndarje sociale: titull, përshkrim dhe imazh Open Graph të konfiguruar.
- Vite + React + Tailwind + lucide-react; alias `@/` për modulet (udhëzime ekzistuese në `.bolt/prompt`).
- Build dhe typecheck kalojnë.

## Open questions & assumptions

- Supozohet se faqja është statike pa backend; asnjë autentikim nuk është e nevojshme për momentin.
- Sjellja e persistencës përtej 7 ditëve (reset, modulo sipas javës) nuk është e specifikuar.
- Domaini i prodhimit/lidhja përfundimtare për ndarjen në WhatsApp nuk është konfirmuar.