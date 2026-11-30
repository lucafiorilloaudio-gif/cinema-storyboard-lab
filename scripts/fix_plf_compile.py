from pathlib import Path

BASE = Path(r"C:\Users\laoum\Desktop\PLF_Grading_Source_for_Antigravity")
SRC = BASE / "src"
TESTS = BASE / "tests"

# Fix PLFGradingPlugin.cpp constructor
cpp_path = SRC / "PLFGradingPlugin.cpp"
with open(cpp_path, "r", encoding="utf-8") as f:
    text = f.read()

text = text.replace("explicit DaMAChromaPlugin(OfxImageEffectHandle p_Handle)", "explicit PLFGradingPlugin(OfxImageEffectHandle p_Handle)")
with open(cpp_path, "w", encoding="utf-8") as f:
    f.write(text)
print("Fixed PLFGradingPlugin.cpp constructor")

# Fix tests/test_gpu_pipeline.cpp
test_path = TESTS / "test_gpu_pipeline.cpp"
with open(test_path, "r", encoding="utf-8") as f:
    t_text = f.read()

# Replace CAM_IPHONE_17_APPLE_LOG2 with CAM_DJI_MINI_5_PRO_DLOGM
t_text = t_text.replace("CAM_IPHONE_17_APPLE_LOG2", "CAM_DJI_MINI_5_PRO_DLOGM")
t_text = t_text.replace("CAM_IPHONE_17_APPLE_LOG", "CAM_IPHONE_APPLE_LOG")

with open(test_path, "w", encoding="utf-8") as f:
    f.write(t_text)
print("Fixed tests/test_gpu_pipeline.cpp")
