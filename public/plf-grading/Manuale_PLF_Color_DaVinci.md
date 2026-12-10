# PLF Color v1.0 — Manuale Operativo per DaVinci Resolve
**Autore:** PLF Film Lab (Pier Luca Fiorillo)  
**Ispirato al Workflow Pro 6-Step:** Color Management → RGB Parade Balance → Waveform Contrast → Color Boost & Chroma Warp → Complementary Teal & Orange (+ Pure Blacks) → Soft Power Window  
**Setup Hardware:** iPhone 16 Pro (`Normal Video SDR Rec.709` — NO Apple Log, NO HDR) + DJI Mini 5 Pro (`D-Log M 10-bit`, `HLG`)  
**Tecnologia:** OpenFX 1.4 64-bit, NVIDIA CUDA JIT (**258 FPS in 4K UHD** — 3.87 ms/frame)

---

## 1. Dove trovarlo in DaVinci Resolve
Il plugin è già installato in `C:\Users\laoum\AppData\Local\OFX\Plugins\PLF_Color.ofx.bundle` (attivo tramite `OFX_PLUGIN_PATH`).  
Riavvia DaVinci Resolve, vai nella pagina **Color** > **Effects** > **OpenFX > Filters > PLF Film Lab** e trascina **`PLF Color`** su un nodo seriale (`Alt + S`).

---

## 2. I 6 Step Integrati nell'Inspector di PLF Color

### Step 1 — `1. Color Management`
- **`Camera Input`**: seleziona `Rec.709 / Gamma 2.4 (iPhone 16 Pro Normal SDR)` oppure `DJI Mini 5 Pro - D-Log M (10-bit)` (oppure `DaVinci Wide Gamut / Intermediate` se usi già il Color Management di progetto).
- **`Output Color Space`**: lascia `Rec.709-A (Web / Social / Mac)` per avere colori coerenti su YouTube, Instagram, iPhone e Mac, oppure scegli `Rec.709 (Gamma 2.4 Cinema)` per proiezione/TV.
- **`Tone Mapping`**: `DaVinci Filmic Roll-Off` gestisce automaticamente la compressione morbida delle alte luci dal Log al display.

### Step 2 — `2. Balance (RGB Parade)`
- Apri lo scope **RGB Parade** in DaVinci Resolve.
- Per un bilanciamento rapido usa **`Temperature`** e **`Tint`**.
- Per il bilanciamento chirurgico da pro, apri **`Precision RGB Color Bars`**: allinea separatamente `Shadows R/G/B` (parte bassa del Parade), `Midtones R/G/B` (centro) e `Highlights R/G/B` (parte alta) fino a portare i tre canali alla stessa altezza.

### Step 3 — `3. Contrast & Tone (Waveform)`
- Apri lo scope **Waveform** (scala 0–1023).
- Regola **`Lift (Black Point)`** per decidere la profondità dei neri senza schiacciare lo 0.
- Regola **`Gain (Soft Highlights)`** leggermente negativo (default `-6`) per alte luci morbide da cinema senza clip a 1023.
- Compensa la luce diffusa con **`Gamma (Midtones / Skin)`** mantenendo gli incarnati intorno al **70%** del Waveform.
- **`Waveform Soft-Clip Protection`** (attivo di default) impedisce matematicamente il crush dei neri e il clip dei bianchi!

### Step 4 — `4. Color Boost & Chroma Warp`
- Apri il **Vectorscope** (con `Show Skin Tone Indicator` attivo).
- Usa **`Color Boost (Smart Vibrance)`** al posto della saturazione piatta: potenzia prima le aree meno sature proteggendo quelle già intense e la pelle.
- Usa i 6 controlli **`Chroma Warp`** (`Foliage Hue/Sat`, `Sky/Blue Hue/Sat`, `Warm/Gold Hue/Sat`) per modellare selettivamente il verde dei boschi alpini, il blu di cielo/laghi o l'oro del tramonto.
- **`Vectorscope Safe Limiter`** mantiene sempre i colori entro i quadrati limite del Vectorscope.

### Step 5 — `5. Look (Teal & Orange + Pure Blacks)`
- Scegli un **`Look Preset`** (`Teal & Orange Pro`, `Clean Natural Cinema`, `Cold Moody Shadows / Warm Skin`, `Alpine Golden Hour`) oppure regola a mano:
  - **`Shadow Push Hue / Amount`**: spinge i Lift verso il ciano/teal (`195°`).
  - **`Midtone Counter-Warmth`**: compensa automaticamente i Gamma verso il colore complementare opposto (giallo/arancio) per ridare vita a mezzi toni e pelle.
  - **`Log Pure Black Cleanup (%)`**: replica il trucco delle Log Wheels sui neri! Elimina selettivamente la tinta fredda **solo** nel punto di nero puro (`0–14%` IRE), mantenendo neri densi e puliti mentre le ombre medie restano ricche di ciano.
  - **`Skin Line Protection (%)`**: protegge automaticamente gli incarnati attorno alla Skin Line del Vectorscope dalla tinta fredda dello sfondo (senza dover tracciare ogni volta una Magic Mask!).

### Step 6 — `6. Power Window (Vignette + Focus)`
- Replica in un solo pannello il nodo circolare + Outside Node (`Alt + O`):
  - Attiva **`Show Window Overlay Mask`** per posizionare `Center X/Y`, `Window Radius` e `Feather Softness` (tienilo alto `70–90%` per renderla invisibile!), poi disattiva l'overlay.
  - **`Outside Gamma (Vignette)`**: scurisce dolcemente i bordi esterni (`-18` default).
  - **`Inside Contrast Pop`** & **`Inside Subject Lift (EV)`**: dà una micro-spinta di contrasto e luce al soggetto centrale per staccarlo dallo sfondo!

### Step 7 — `7. Master Output`
- **`Master Mix (%)`**: dosaggio globale dell'effetto.
- **`Split Compare (A/B)`**: confronto istantaneo Prima/Dopo a metà schermo.
