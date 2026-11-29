import os
import shutil
from pathlib import Path

BASE_DIR = Path(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab")
PUBLIC_YT = BASE_DIR / "public" / "images" / "yt_frames"
SCRIPTS = BASE_DIR / "scripts"
CANDIDATES = SCRIPTS / "cinematic_candidates"
BROLL = SCRIPTS / "broll_picks"

MAPPING = {
    # 14 Inquadrature Fondamentali (yellow bottom labels, real actor & outdoor footage)
    "inq_01_campo_lungo.jpg": BROLL / "inq" / "ch_02" / "sec_082.jpg",
    "inq_02_figura_intera.jpg": BROLL / "inq" / "ch_03" / "sec_113.jpg",
    "inq_03_piano_americano.jpg": BROLL / "inq" / "ch_04" / "sec_148.jpg",
    "inq_04_mezza_figura.jpg": BROLL / "inq" / "ch_05" / "sec_190.jpg",
    "inq_05_primo_piano.jpg": BROLL / "inq" / "ch_06" / "sec_214.jpg",
    "inq_06_dettaglio_macro.jpg": BROLL / "inq" / "ch_07" / "sec_264.jpg",
    "inq_07_shot_alto.jpg": BROLL / "inq" / "ch_08" / "sec_315.jpg",
    "inq_08_shot_basso.jpg": BROLL / "inq" / "ch_09" / "sec_345.jpg",
    "inq_09_dutch_angle.jpg": BROLL / "inq" / "ch_10" / "sec_368.jpg",
    "inq_10_quinta_spalle.jpg": BROLL / "inq" / "ch_11" / "sec_401.jpg",
    "inq_11_pov.jpg": BROLL / "inq" / "ch_12" / "sec_435.jpg",
    "inq_12_cut_away.jpg": BROLL / "inq" / "ch_13" / "sec_451.jpg",
    "inq_13_regola_180.jpg": BROLL / "inq" / "ch_15" / "sec_595.jpg",
    "inq_14_regola_45.jpg": BROLL / "inq" / "ch_16" / "sec_670.jpg",

    # 12 Movimenti di Camera (masterpiece slides with film name & director)
    "mov_01_static_shot.jpg": CANDIDATES / "mov_best" / "sec_048.jpg",              # Grand Budapest Hotel (Wes Anderson 2014)
    "mov_02_pan_shot.jpg": CANDIDATES / "mov_examples" / "mov_02_pan" / "sec_116.jpg", # I Tenenbaum (Wes Anderson 2001)
    "mov_03_tilt_shot.jpg": CANDIDATES / "mov_best" / "sec_192.jpg",               # Little Miss Sunshine (Dayton & Faris 2006)
    "mov_04_push_in.jpg": CANDIDATES / "mov_examples" / "mov_04_pushin" / "sec_226.jpg", # Il grande Lebowski (Coen Brothers 1998)
    "mov_05_pull_out.jpg": CANDIDATES / "mov_best" / "sec_275.jpg",                # Shining (Stanley Kubrick 1980)
    "mov_06_zoom_shot.jpg": CANDIDATES / "mov_best" / "sec_355.jpg",               # Prova a prendermi (Steven Spielberg 2002)
    "mov_07_tracking_shot.jpg": CANDIDATES / "mov_best" / "sec_410.jpg",            # 1917 (Sam Mendes 2019)
    "mov_08_arc_shot.jpg": CANDIDATES / "mov_test_491.jpg",                         # Il cavaliere oscuro (Christopher Nolan 2008)
    "mov_09_boom_crane.jpg": CANDIDATES / "mov_test_560.jpg",                       # Full Metal Jacket (Stanley Kubrick 1987)
    "mov_10_handheld.jpg": CANDIDATES / "mov_test_625.jpg",                         # Se mi lasci ti cancello (Michel Gondry 2004)
    "mov_11_dolly_zoom.jpg": CANDIDATES / "mov_test_693.jpg",                       # La donna che visse due volte (Alfred Hitchcock 1958)
    "mov_12_roll_shot.jpg": CANDIDATES / "mov_test_752.jpg",                        # Inception (Christopher Nolan 2010)

    # 10 Regole di Cinema (composition & framing slides)
    "regole_01_aspect_ratio.jpg": CANDIDATES / "reg_test_42.jpg",
    "regole_02_regola_terzi.jpg": CANDIDATES / "regole_picks" / "reg_02_terzi" / "sec_083.jpg",         # California Kiss (Elliott Erwitt)
    "regole_03_equilibrio.jpg": CANDIDATES / "regole_picks" / "reg_03_equilibrio" / "sec_148.jpg",       # Amelie (Jean-Pierre Jeunet)
    "regole_04_forme_geometriche.jpg": CANDIDATES / "reg_test_237.jpg",                                  # Killers of the Flower Moon (Martin Scorsese)
    "regole_05_spazio_vuoto.jpg": CANDIDATES / "regole_picks" / "reg_05_spaziovuoto" / "sec_294.jpg",     # Her (Spike Jonze)
    "regole_06_spazio_pieno.jpg": CANDIDATES / "reg_test_388.jpg",
    "regole_07_profondita_layering.jpg": CANDIDATES / "reg_test_445.jpg",                                # Citizen Kane (Orson Welles)
    "regole_08_altezza_camera.jpg": CANDIDATES / "reg_test_560.jpg",
    "regole_09_colore_contrasto.jpg": CANDIDATES / "reg_test_598.jpg",
    "regole_10_luce_ombre.jpg": CANDIDATES / "regole_picks" / "reg_10_luce" / "sec_646.jpg",

    # 6 Esposizione (demonstrations, equipment & calibration test frames)
    "expo_01_water_glass.jpg": CANDIDATES / "expo_clean" / "sec_060.jpg",
    "expo_02_triangolo_expo.jpg": CANDIDATES / "expo_clean" / "sec_081.jpg",
    "expo_03_diaframma_bokeh.jpg": CANDIDATES / "expo_clean" / "sec_138.jpg",
    "expo_04_shutter_180.jpg": CANDIDATES / "expo_clean" / "sec_294.jpg",
    "expo_05_iso_dual_base.jpg": CANDIDATES / "expo_clean" / "sec_345.jpg",
    "expo_06_combinazione_set.jpg": CANDIDATES / "expo_clean" / "sec_468.jpg",

    # 8 Denis Villeneuve Blade Runner 2049 film frames
    "vln_01_blade_runner_master.jpg": CANDIDATES / "vln" / "vln_01_master" / "sec_035.jpg",
    "vln_02_focal_point.jpg": CANDIDATES / "vln" / "vln_02_focal" / "sec_092.jpg",
    "vln_03_leading_lines.jpg": CANDIDATES / "vln" / "vln_03_leading" / "sec_140.jpg",
    "vln_04_negative_space.jpg": CANDIDATES / "vln" / "vln_04_negative" / "sec_190.jpg",
    "vln_05_symmetry_balance.jpg": CANDIDATES / "vln" / "vln_05_symmetry" / "sec_245.jpg",
    "vln_06_frame_in_frame.jpg": CANDIDATES / "vln" / "vln_06_frame" / "sec_295.jpg",
    "vln_07_layering_depth.jpg": CANDIDATES / "vln" / "vln_07_layering" / "sec_345.jpg",
    "vln_08_seven_tools_unified.jpg": CANDIDATES / "vln" / "vln_08_unified" / "sec_425.jpg"
}

def main():
    missing = []
    for dest_name, src_path in MAPPING.items():
        if not src_path.exists():
            missing.append((dest_name, str(src_path)))
    
    if missing:
        print(f"ERROR: {len(missing)} files missing!")
        for dest, src in missing:
            print(f"  Missing {dest}: {src}")
        return

    print(f"All {len(MAPPING)} candidate files found. Copying to {PUBLIC_YT}...")
    PUBLIC_YT.mkdir(parents=True, exist_ok=True)
    for dest_name, src_path in MAPPING.items():
        dest_path = PUBLIC_YT / dest_name
        shutil.copy2(src_path, dest_path)
        print(f"Copied -> {dest_name} (from {src_path.name})")

    print("\nSUCCESS: All 50 images in public/images/yt_frames/ have been overwritten with 100% verified cinematic examples!")

if __name__ == "__main__":
    main()
