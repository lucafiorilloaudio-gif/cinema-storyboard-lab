import os
import shutil
import winreg
from pathlib import Path

USER_OFX = Path(os.path.expanduser(r"~\AppData\Local\OFX\Plugins"))
USER_OFX.mkdir(parents=True, exist_ok=True)

SRC_BUNDLE = Path(r"C:\Users\laoum\Desktop\PLF_Grading_Source_for_Antigravity\build\PLF_Grading.ofx.bundle")
DST_BUNDLE = USER_OFX / "PLF_Grading.ofx.bundle"

if DST_BUNDLE.exists():
    shutil.rmtree(DST_BUNDLE)
shutil.copytree(SRC_BUNDLE, DST_BUNDLE)

print("Copied bundle to:", DST_BUNDLE)
print("Binary exists:", (DST_BUNDLE / "Contents" / "Win64" / "PLF_Grading.ofx").exists())

# Set OFX_PLUGIN_PATH in user registry
reg_key = winreg.OpenKey(winreg.HKEY_CURRENT_USER, r"Environment", 0, winreg.KEY_ALL_ACCESS)
try:
    val, _ = winreg.QueryValueEx(reg_key, "OFX_PLUGIN_PATH")
except FileNotFoundError:
    val = ""

user_path_str = str(USER_OFX)
if user_path_str not in val:
    new_val = f"{user_path_str};{val}".strip(";")
    winreg.SetValueEx(reg_key, "OFX_PLUGIN_PATH", 0, winreg.REG_EXPAND_SZ, new_val)
    print("Updated User OFX_PLUGIN_PATH:", new_val)
else:
    print("OFX_PLUGIN_PATH already contains:", user_path_str)

winreg.CloseKey(reg_key)

# Also create Documents\PLF Grading LUTs and copy both .cube files into it!
DOCS_LUTS = Path(os.path.expanduser(r"~\Documents\PLF Grading LUTs"))
DOCS_LUTS.mkdir(parents=True, exist_ok=True)

for lut_name in ["Autumn_Rust_SLog3_to_Rec709.cube", "Nolan_Cinematic_SLog3_to_Rec709.cube"]:
    src_lut = Path(r"C:\Users\laoum\Desktop\PLF_Grading_Source_for_Antigravity\luts") / lut_name
    dst_lut = DOCS_LUTS / lut_name
    shutil.copy2(src_lut, dst_lut)
    print(f"Copied {lut_name} to {dst_lut}")

print("Installation into User environment completed successfully!")
