# PLF Grading v1.1 — Manuale Operativo per DaVinci Resolve (Full CST Edition)
**Autore:** PLF Film Lab (Pier Luca Fiorillo)  
**Setup Hardware:** iPhone 16 Pro (Normal Video SDR Rec.709 — ottiche 0.5x/1x/2x/5x) + DJI Mini 5 Pro (`D-Log M 10-bit`)  
**Tecnologia:** OpenFX 1.4 a 64-bit, accelerazione nativa NVIDIA CUDA JIT (Full DaVinci CST + Film Emulation)

---

## 1. Cos'è PLF Grading

**PLF Grading v1.1** è una suite completa di color grading cinematografico sviluppata come plugin nativo **OpenFX** per **DaVinci Resolve (Free & Studio)**. 
A differenza delle normali LUT o dei plugin generici, PLF Grading integra un **Color Space Transform (CST) completo al 100%** con tutte le voci di DaVinci Resolve e l'intera catena cinematografica a **32-bit float** direttamente sulla GPU NVIDIA:

1. **Color Space Transform (CST) Completo:** Tutte le impostazioni del CST nativo di DaVinci Resolve:
   - **Input / Output Color Space** (22 spazi colore CIE 1931 verificati: Rec.709, Rec.2020, DaVinci Wide Gamut, DJI D-Gamut, ARRI Wide Gamut 3/4, REDWideGamutRGB, BMD Gen 4/5, Canon, Panasonic, Fuji, ACES AP0/AP1, P3-D65/DCI, sRGB, XYZ)
   - **Input / Output Gamma** (25 curve: Gamma 2.4/2.2/2.6, Rec.709, sRGB, Linear, DaVinci Intermediate, DJI D-Log M/D-Log, Rec.2100 HLG/ST2084 PQ, ARRI LogC3/C4, RED Log3G10, BMD Film Gen 5, Canon Log 2/3, V-Log, F-Log/F-Log2, Cineon)
   - **Pulsante `Swap`** per invertire al volo Input e Output + **Camera Quick Preset** (1 click per iPhone 16 Pro Normal SDR, DJI Mini 5 Pro, DaVinci Wide Gamut, ecc.)
   - **Tone Mapping:** `Tone Mapping Method` (None, Simple, Luminance Mapping, DaVinci, Saturation Preserving), `Use Custom Max. Input`, `Max. Input (nits)`, `Use Custom Max. Output`, `Max. Output (nits)`, `Adaptation` (default 9.00)
   - **Gamut Mapping:** `Gamut Mapping Method` (None, Saturation Compression con Knee/Max, Reference Gamut Compression ACES con %)
   - **Advanced:** `Use HDR Standard Conversion`, `Use HDR 203 Nits Diffuse White`, `Apply Forward OOTF`, `Apply Inverse OOTF`, `Use White Point Adaptation` (Bradford).
3. **16 Film Looks & 3D LUT Engine:** Look chimici (Kodak 2383 D65/Warm, Portra 400, Fuji Eterna, CineStill 800T, Teal & Orange, Nordic Moody, Bleach Bypass, Tri-X 400 B&W) e le due LUT d'autore integrate: **Autumn Rust** e **Nolan Cinematic**.
4. **Densità Cromatica Sottrattiva (Color Punch):** Scrive i colori primari saturati con densità filmica, evitando l'effetto "digitale al neon".
5. **Protezione & Esaltazione Incarnati:** Controllo fine di Skin Hue e Skin Richness lungo il vettore a 57° del vectorscopio.
6. **Alazione Ottica Multi-Pass (Film Halation):** Alone caldo rosso/arancio generato dalla rifrazione interna della luce negli strati chimici della pellicola.
7. **Grana Filmica Procedurale 35mm / 16mm:** Grana dinamica non ripetitiva, animata fotogramma per fotogramma con pesatura zonale (attiva sui medi toni, preserva i neri puliti).
8. **Split Compare A/B:** Schermo diviso per comparare istantaneamente il Log sorgente con l'output graduato.

---

## 2. Come Vedere il Plugin in DaVinci Resolve

Il plugin è già stato configurato per essere riconosciuto automaticamente dal sistema:

### Metodo 1: Avvio Diretto (Variabile d'Ambiente Utente)
Il bundle è installato in:  
`C:\Users\laoum\AppData\Local\OFX\Plugins\PLF_Grading.ofx.bundle`  
La variabile di sistema `OFX_PLUGIN_PATH` è stata registrata nel tuo account Windows.  
Ti basta **avviare DaVinci Resolve**:
1. Apri un progetto qualsiasi.
2. Vai nella pagina **Color**.
3. In alto a destra clicca su **Effects** (Libreria Effetti).
4. Cerca **"PLF Grading"** oppure scorri la categoria **OpenFX > Filters > PLF Film Lab**.
5. Troverai l'effetto **PLF Grading**.

### Metodo 2: Installatore di Sistema Globale (1-Click sul Desktop)
Sul tuo Desktop trovi il file:  
`C:\Users\laoum\Desktop\Installa_PLF_Grading_in_DaVinci.bat`
- Fai doppio click sul file.
- Windows mostrerà il popup UAC ("Vuoi consentire a questa app..."): clicca **Sì**.
- Il bundle verrà copiato istantaneamente nella cartella comune di sistema:  
  `C:\Program Files\Common Files\OFX\Plugins\PLF_Grading.ofx.bundle`.

---

## 3. Guida al Grading Passo-Passo (Workflow Raccomandato)

### Passo 1: Crea il Nodo Serial
- Sulla clip della tua timeline, premi `Alt + S` per aggiungere un nuovo nodo seriale.
- Trascina **PLF Grading** dalla finestra Effects sul nodo.

### Passo 2: Imposta il Color Space Transform (Gruppo 1. Color Space Transform)
Nell'Inspector di PLF Grading trovi ora **tutte le voci complete del Color Space Transform (CST)** di DaVinci Resolve:
- **Impostazione Manuale CST (come nel CST di Resolve):**
  - `Input Color Space`: es. `Rec.709` (per iPhone 16 Pro Normal SDR) oppure `DJI D-Gamut`, `DaVinci Wide Gamut`, `Rec.2020`, ecc.
  - `Input Gamma`: es. `Gamma 2.4` / `Rec.709` (iPhone Normal SDR) oppure `DJI D-Log M`, `DaVinci Intermediate`, `Rec.2100 HLG`, ecc.
  - `Output Color Space`: `Rec.709` (o `DaVinci Wide Gamut` se lavori in DWG)
  - `Output Gamma`: `Gamma 2.4` (o `Gamma 2.2` / `DaVinci Intermediate`)
  - Pulsante **`Swap`**: scambia istantaneamente Input e Output Color Space/Gamma.
  - Sottosezioni **`Tone Mapping`** (`DaVinci`, `Adaptation 9.00`, `Max. Input/Output nits`), **`Gamut Mapping`** (`None`, `Saturation Compression`, `Reference Gamut Compression ACES`) e **`Advanced`** (`Forward/Inverse OOTF`, `White Point Adaptation`, `HDR 203 Nits`).
- **Oppure usa `Camera Quick Preset` (1-Click):** seleziona subito `iPhone 16 Pro (Normal SDR Rec.709) -> DWG`, `DJI Mini 5 Pro - D-Log M -> Rec.709`, `DJI Mini 5 Pro - D-Log M -> DaVinci Wide Gamut / DI`, ecc. per compilare in automatico tutte e 4 le voci del CST!

### Passo 3: Scegli il Look (Gruppo 2. Creative Look)
- Seleziona il preset artistico desiderato:
  * **Autumn Rust:** Look caldo con viraggio ruggine/arancio per boschi, rocce montane e valli orobiche.
  * **Nolan Cinematic:** Contrasto profondo, neri densi filmici Kodak, ombre con tocco acciaio/ciano.
  * **Kodak 2383 Classic:** La leggendaria pellicola di stampa cinematografica di Hollywood.
  * **User LUT Library:** Permette di selezionare direttamente qualsiasi file `.cube` salvato nella cartella `Documents\PLF Grading LUTs`. Puoi cliccare sul pulsante **+ Add .cube LUT...** per importarne di nuove al volo!

### Passo 4: Ottimizzazione Primaria & Incarnato (Gruppo 3 & 4)
- **Exposure (EV):** Regola l'esposizione in veri stop fotografici.
- **Contrast & Pivot:** Incrementa il contrasto mantenendo il perno sul grigio neutro.
- **Color Punch:** Aumenta al 20-30% per ottenere quell'aspetto materico e denso tipico della pellicola 35mm.
- **Skin Hue & Skin Richness:** Assicura che i toni della pelle risaltino naturali, sani e tridimensionali.

### Passo 5: Alazione & Grana (Gruppo 5 & 6)
- **Film Halation:**
  * Attiva la casella `Enable Film Halation`.
  * `Strength`: 0.35 (dosato e naturale).
  * `Radius`: 0.30.
  * `Threshold`: 0.70 (agisce solo sulle sorgenti reali di luce, cieli o bordi in forte controluce).
- **Film Grain:**
  * Attiva `Enable Film Grain`.
  * `Amount`: 0.25.
  * `Size`: 1.10 per grana fine 35mm, oppure 1.80 per grana vintage 16mm.
  * `Color / Roughness`: 0.35 per un bilanciamento tra granulosità monocromatica e sfumatura dye chimica.

### Passo 6: Verifica A/B (Split Compare)
- Nel gruppo **7. Vignette & Output**, spunta `Split Compare (A/B)`:  
  Metà schermo mostrerà il Log originale e metà schermo mostrerà il grado cinematografico finale.

---

## 4. Dove si Trovano le LUT e i File

- **Cartella LUT Utente per il Plugin:**  
  `C:\Users\laoum\Documents\PLF Grading LUTs`  
  *(Autumn_Rust e Nolan_Cinematic sono già inserite qui!)*
- **Libreria LUT Nativa di DaVinci Resolve:**  
  `C:\ProgramData\Blackmagic Design\DaVinci Resolve\Support\LUT\PLF Grading`  
  *(Visibili direttamente anche nel browser LUT standard di DaVinci).*
- **Cartella Completa Sorgenti e Build:**  
  `C:\Users\laoum\Desktop\PLF_Grading_Source_for_Antigravity`
- **Installatore Batch Desktop:**  
  `C:\Users\laoum\Desktop\Installa_PLF_Grading_in_DaVinci.bat`
