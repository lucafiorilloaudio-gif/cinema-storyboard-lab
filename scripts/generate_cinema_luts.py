import os
import sys
import numpy as np
import colorsys
from pathlib import Path

# Paths
DESKTOP_DIR = Path(os.path.expanduser(r"~\Desktop"))
PROJECT_ROOT = Path(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab")
PUBLIC_LUTS_DIR = PROJECT_ROOT / "public" / "luts"

PUBLIC_LUTS_DIR.mkdir(parents=True, exist_ok=True)
DESKTOP_DIR.mkdir(parents=True, exist_ok=True)

LUT_SIZE = 33

# Matrix S-Gamut3.Cine to Rec.709 Linear
M_SGAMUT3CINE_TO_REC709 = np.array([
    [ 1.65256, -0.55152, -0.10104],
    [-0.12456,  1.11545,  0.00911],
    [-0.01252, -0.05523,  1.06775]
], dtype=np.float64)

def slog3_to_linear(y):
    """Converts S-Log3 [0, 1] input to linear scene reflectance."""
    y = np.clip(y, 0.0, 1.0)
    y_cut = 171.2102946643160 / 1023.0
    if y >= y_cut:
        lin = (10.0 ** ((y * 1023.0 - 420.0) / 261.5)) * 0.19 - 0.01
    else:
        lin = (y * 1023.0 - 95.0) * 0.01125000 / (171.2102946643160 - 95.0)
    return max(0.0, float(lin))

def filmic_tonemap(x, contrast=1.15, shoulder=0.88, exposure=1.35):
    """
    Filmic S-curve tone mapping with smooth toe, midtone contrast,
    and soft highlight roll-off compressing high dynamic range into [0, 1].
    """
    if x <= 0.0:
        return 0.0
    # Scaled linear value
    scaled = x * exposure
    # Filmic curve function: f(x) = x^c / (x^c + s^c)
    # Parametric curve with linear mid section and soft asymptotic shoulder
    a = contrast
    b = 0.45
    # Rational roll-off
    mapped = (scaled * (scaled + 0.02)) / (scaled * (scaled + b) + 0.035)
    # Apply subtle S-curve contrast around mid-gray 0.42
    # Sigmoidal mapping
    m = 0.42
    if mapped < m:
        out = m * ((mapped / m) ** 1.08)
    else:
        out = m + (1.0 - m) * (((mapped - m) / (1.0 - m)) ** 0.95)
    return np.clip(out, 0.0, 1.0)

def rec709_oetf(x):
    """Standard ITU-R BT.709 transfer function (linear display to gamma)."""
    x = max(0.0, float(x))
    if x < 0.018:
        val = 4.5 * x
    else:
        val = 1.099 * (x ** 0.45) - 0.099
    return np.clip(val, 0.0, 1.0)

def apply_autumn_rust_grade(r_lin, g_lin, b_lin):
    """
    Autumn Rust look:
    - S-Log3/S-Gamut3.Cine to Rec.709
    - Greens & Yellows shifted towards warm rust, burnt orange, golden amber
    - Cyans and cold greens desaturated and muted
    - Healthy, glowing warm skin tones preserved along the vectorscope skin line
    - Deep clean shadows with gentle filmic contrast
    """
    # 1. Transform linear S-Gamut3.Cine to Rec.709 Linear
    vec = np.array([r_lin, g_lin, b_lin], dtype=np.float64)
    rec709_lin = M_SGAMUT3CINE_TO_REC709 @ vec
    rec709_lin = np.maximum(0.0, rec709_lin)

    # 2. Tone map to display luminance [0, 1]
    # Tone map each channel while preserving color ratios
    luma = 0.2126 * rec709_lin[0] + 0.7152 * rec709_lin[1] + 0.0722 * rec709_lin[2]
    if luma <= 1e-6:
        return 0.0, 0.0, 0.0
    
    mapped_luma = filmic_tonemap(luma, contrast=1.12, exposure=1.38)
    # Scale channels proportionally to mapped luminance
    scale = mapped_luma / luma
    r_mapped = np.clip(rec709_lin[0] * scale, 0.0, 1.0)
    g_mapped = np.clip(rec709_lin[1] * scale, 0.0, 1.0)
    b_mapped = np.clip(rec709_lin[2] * scale, 0.0, 1.0)

    # 3. Apply Rec.709 Gamma
    r_gam = rec709_oetf(r_mapped)
    g_gam = rec709_oetf(g_mapped)
    b_gam = rec709_oetf(b_mapped)

    # 4. Color manipulation in HSV space
    h, s, v = colorsys.rgb_to_hsv(r_gam, g_gam, b_gam)
    hue_deg = h * 360.0

    # Skin tone protection zone: Hue between 15° and 35°
    skin_weight = max(0.0, 1.0 - abs(hue_deg - 26.0) / 16.0)

    # Foliage Green / Yellow shift (Hue 60° to 150°)
    if 55.0 <= hue_deg <= 165.0:
        # Distance from foliage center (~105°)
        foliage_factor = max(0.0, 1.0 - abs(hue_deg - 105.0) / 55.0)
        # Shift hue towards rust/orange (around 36°-42°)
        target_hue = 38.0 / 360.0
        # Blend hue
        shift_strength = 0.72 * foliage_factor
        h = (1.0 - shift_strength) * h + shift_strength * target_hue
        # Boost saturation of warm rust slightly and add rich density
        s = np.clip(s * (1.0 + 0.18 * foliage_factor), 0.0, 1.0)
        v = np.clip(v * (1.0 - 0.08 * foliage_factor), 0.0, 1.0)

    # Yellows (Hue 40° to 60°) -> shift to rich golden amber (36°)
    elif 36.0 <= hue_deg < 55.0:
        yellow_factor = (55.0 - hue_deg) / 19.0
        target_amber = 34.0 / 360.0
        h = (1.0 - 0.55 * yellow_factor) * h + (0.55 * yellow_factor) * target_amber
        s = np.clip(s * 1.10, 0.0, 1.0)

    # Cyan / cold blues (Hue 170° to 215°) -> desaturate cold harshness
    elif 170.0 <= hue_deg <= 220.0:
        cyan_factor = max(0.0, 1.0 - abs(hue_deg - 195.0) / 25.0)
        s = np.clip(s * (1.0 - 0.38 * cyan_factor), 0.0, 1.0)

    # Skin tone preservation (warm, flattering, protected from rust shift)
    if skin_weight > 0.0:
        # Keep skin tone hue stable around 25°-28°
        target_skin = 26.0 / 360.0
        h = (1.0 - 0.15 * skin_weight) * h + (0.15 * skin_weight) * target_skin
        s = np.clip(s * (1.0 + 0.05 * skin_weight), 0.0, 1.0)

    # Convert back to RGB
    r_final, g_final, b_final = colorsys.hsv_to_rgb(h, s, v)

    # Deep shadow warmth & cleanliness (prevent color noise in blacks)
    if mapped_luma < 0.12:
        shadow_mask = (0.12 - mapped_luma) / 0.12
        # Slight warm toe, zero crushed artifacts
        r_final = np.clip(r_final * (1.0 + 0.02 * shadow_mask), 0.0, 1.0)
        b_final = np.clip(b_final * (1.0 - 0.03 * shadow_mask), 0.0, 1.0)

    return np.clip(r_final, 0.0, 1.0), np.clip(g_final, 0.0, 1.0), np.clip(b_final, 0.0, 1.0)

def apply_nolan_cinematic_grade(r_lin, g_lin, b_lin):
    """
    Christopher Nolan Cinematic look:
    - High controlled filmic contrast with dense, rich blacks (Kodak 5219 feel)
    - Shadows: subtle cool/steel/teal tint for depth and dramatic weight
    - Highlights: clean, crisp, neutral-warm with gentle roll-off
    - True-to-life skin tones with high subject separation
    - Controlled saturation in greens/magentas for that grand 70mm film look
    """
    # 1. Transform linear S-Gamut3.Cine to Rec.709 Linear
    vec = np.array([r_lin, g_lin, b_lin], dtype=np.float64)
    rec709_lin = M_SGAMUT3CINE_TO_REC709 @ vec
    rec709_lin = np.maximum(0.0, rec709_lin)

    # 2. Tone map to display luminance [0, 1] with higher filmic contrast
    luma = 0.2126 * rec709_lin[0] + 0.7152 * rec709_lin[1] + 0.0722 * rec709_lin[2]
    if luma <= 1e-6:
        return 0.0, 0.0, 0.0

    # Nolan contrast curve: punchier toe, steep midtone slope, smooth highlight compression
    scaled = luma * 1.42
    # S-curve with deep blacks
    mapped_luma = (scaled * (scaled + 0.015)) / (scaled * (scaled + 0.40) + 0.042)
    # Boost contrast around 0.38
    m = 0.38
    if mapped_luma < m:
        mapped_luma = m * ((mapped_luma / m) ** 1.18)
    else:
        mapped_luma = m + (1.0 - m) * (((mapped_luma - m) / (1.0 - m)) ** 0.92)
    mapped_luma = np.clip(mapped_luma, 0.0, 1.0)

    scale = mapped_luma / luma
    r_mapped = np.clip(rec709_lin[0] * scale, 0.0, 1.0)
    g_mapped = np.clip(rec709_lin[1] * scale, 0.0, 1.0)
    b_mapped = np.clip(rec709_lin[2] * scale, 0.0, 1.0)

    # 3. Apply Rec.709 Gamma
    r_gam = rec709_oetf(r_mapped)
    g_gam = rec709_oetf(g_mapped)
    b_gam = rec709_oetf(b_mapped)

    # 4. Shadow split toning: subtle cool steel / deep teal undertone in shadows
    # Only applies to lower 30% luminance, smoothly vanishing at midtones and absolute black
    if mapped_luma < 0.35 and mapped_luma > 0.005:
        # Bell curve peaked around luma ~ 0.12
        shadow_blend = (mapped_luma / 0.35) * ((0.35 - mapped_luma) / 0.23) * 3.5
        shadow_blend = np.clip(shadow_blend, 0.0, 1.0)
        # Add cool steel tint (slight cyan-blue push, slight red reduction)
        r_gam = np.clip(r_gam - 0.018 * shadow_blend, 0.0, 1.0)
        g_gam = np.clip(g_gam + 0.006 * shadow_blend, 0.0, 1.0)
        b_gam = np.clip(b_gam + 0.024 * shadow_blend, 0.0, 1.0)

    # 5. Color adjustments in HSV
    h, s, v = colorsys.rgb_to_hsv(r_gam, g_gam, b_gam)
    hue_deg = h * 360.0

    # Controlled green desaturation (subtle Kodak film look where foliage is dark and muted)
    if 65.0 <= hue_deg <= 155.0:
        green_factor = max(0.0, 1.0 - abs(hue_deg - 110.0) / 45.0)
        s = np.clip(s * (1.0 - 0.22 * green_factor), 0.0, 1.0)
        v = np.clip(v * (1.0 - 0.06 * green_factor), 0.0, 1.0)

    # Skin tone fidelity (around 24°-27°): maintain healthy saturation and natural warmth
    if 16.0 <= hue_deg <= 36.0:
        skin_factor = max(0.0, 1.0 - abs(hue_deg - 25.0) / 10.0)
        s = np.clip(s * (1.0 + 0.04 * skin_factor), 0.0, 1.0)

    r_final, g_final, b_final = colorsys.hsv_to_rgb(h, s, v)

    # Highlight warmth (slight analog film warmth on bright highlights)
    if mapped_luma > 0.70:
        hi_factor = (mapped_luma - 0.70) / 0.30
        r_final = np.clip(r_final + 0.008 * hi_factor, 0.0, 1.0)
        g_final = np.clip(g_final + 0.004 * hi_factor, 0.0, 1.0)
        b_final = np.clip(b_final - 0.010 * hi_factor, 0.0, 1.0)

    return np.clip(r_final, 0.0, 1.0), np.clip(g_final, 0.0, 1.0), np.clip(b_final, 0.0, 1.0)

def generate_cube_lut(title, grade_func, out_paths):
    """
    Generates a 33x33x33 3D LUT .cube file.
    Follows standard Adobe Cube format:
    - LUT_3D_SIZE 33
    - DOMAIN_MIN 0.0 0.0 0.0
    - DOMAIN_MAX 1.0 1.0 1.0
    - Ordering: R changes fastest, then G, then B.
    - Exactly 35,937 RGB triplets.
    """
    lines = [
        f"# {title}",
        f"# Input: Sony S-Log3 / S-Gamut3.Cine",
        f"# Output: ITU-R BT.709 Gamma 2.4",
        f"# Generated for Sony a6700 & DaVinci Resolve",
        f"TITLE \"{title}\"",
        f"LUT_3D_SIZE {LUT_SIZE}",
        f"DOMAIN_MIN 0.0 0.0 0.0",
        f"DOMAIN_MAX 1.0 1.0 1.0",
        ""
    ]

    total_points = LUT_SIZE * LUT_SIZE * LUT_SIZE
    data_rows = 0

    coords = np.linspace(0.0, 1.0, LUT_SIZE, dtype=np.float64)

    # Standard .cube order: B slowest, G middle, R fastest
    for b_idx in range(LUT_SIZE):
        b_in = coords[b_idx]
        b_lin = slog3_to_linear(b_in)
        for g_idx in range(LUT_SIZE):
            g_in = coords[g_idx]
            g_lin = slog3_to_linear(g_in)
            for r_idx in range(LUT_SIZE):
                r_in = coords[r_idx]
                r_lin = slog3_to_linear(r_in)

                # Apply color transform
                r_out, g_out, b_out = grade_func(r_lin, g_lin, b_lin)

                # Format RGB with 6 decimals
                line = f"{r_out:.6f} {g_out:.6f} {b_out:.6f}"
                lines.append(line)
                data_rows += 1

    content = "\n".join(lines) + "\n"

    for p in out_paths:
        p.parent.mkdir(parents=True, exist_ok=True)
        with open(p, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Saved: {p} (size: {os.path.getsize(p)} bytes, {data_rows} data lines)")

    return data_rows

def main():
    print("=== GENERATING 3D CINEMA LUTS (33x33x33) ===")

    # 1. Autumn Rust LUT
    autumn_title = "Autumn Rust S-Log3 to Rec.709"
    autumn_desktop = DESKTOP_DIR / "Autumn_Rust_SLog3_to_Rec709.cube"
    autumn_public = PUBLIC_LUTS_DIR / "Autumn_Rust_SLog3_to_Rec709.cube"
    rows1 = generate_cube_lut(autumn_title, apply_autumn_rust_grade, [autumn_desktop, autumn_public])

    # 2. Nolan Cinematic LUT
    nolan_title = "Nolan Cinematic S-Log3 to Rec.709"
    nolan_desktop = DESKTOP_DIR / "Nolan_Cinematic_SLog3_to_Rec709.cube"
    nolan_public = PUBLIC_LUTS_DIR / "Nolan_Cinematic_SLog3_to_Rec709.cube"
    rows2 = generate_cube_lut(nolan_title, apply_nolan_cinematic_grade, [nolan_desktop, nolan_public])

    print(f"\nVerification:")
    print(f"- Autumn Rust lines: {rows1} (Expected: 35937)")
    print(f"- Nolan Cinematic lines: {rows2} (Expected: 35937)")
    assert rows1 == 35937, "Autumn Rust row count mismatch!"
    assert rows2 == 35937, "Nolan Cinematic row count mismatch!"
    print("ALL LUTS GENERATED AND VERIFIED SUCCESSFULLY!")

if __name__ == "__main__":
    main()
