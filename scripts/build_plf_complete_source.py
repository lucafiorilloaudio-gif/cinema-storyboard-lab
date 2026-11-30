import os
import re
from pathlib import Path

BASE = Path(r"C:\Users\laoum\Desktop\PLF_Grading_Source_for_Antigravity")
SRC = BASE / "src"
TESTS = BASE / "tests"

# 1. Update ChromaParams.h
params_h = SRC / "ChromaParams.h"
content_params = """#pragma once
#include <cstdint>

namespace dama {

enum CameraProfile : int {
    CAM_SONY_A6700_SLOG3_CINE = 0, // Sony a6700: S-Log3 / S-Gamut3.Cine (10-bit 4:2:2)
    CAM_SONY_A6700_SLOG3      = 1, // Sony a6700: S-Log3 / S-Gamut3
    CAM_SONY_A6700_SCINETONE  = 2, // Sony a6700: S-Cinetone (Rec.709)
    CAM_DJI_MINI_5_PRO_DLOGM  = 3, // DJI Mini 5 Pro: D-Log M (10-bit)
    CAM_DJI_MINI_5_PRO_HLG    = 4, // DJI Mini 5 Pro: HLG / Rec.2020 (10-bit)
    CAM_IPHONE_APPLE_LOG      = 5, // Apple Log / Rec.2020 (iPhone ProRes Log)
    CAM_REC709_PASSTHROUGH    = 6  // Rec.709 (Already Converted / Standard)
};

enum CreativeLook : int {
    LOOK_NEUTRAL_CINEMA    = 0,
    LOOK_KODAK_2383_D65    = 1,
    LOOK_KODAK_2383_WARM   = 2,
    LOOK_KODAK_PORTRA_400  = 3,
    LOOK_KODAK_GOLD_200    = 4,
    LOOK_FUJI_3513_ETERNA  = 5,
    LOOK_FUJI_VELVIA       = 6,
    LOOK_CINESTILL_800T    = 7,
    LOOK_TEAL_ORANGE       = 8,
    LOOK_NORDIC_MOODY      = 9,
    LOOK_CLEAN_COMMERCIAL  = 10,
    LOOK_BLEACH_BYPASS     = 11,
    LOOK_TRIX_400_BW       = 12,
    LOOK_AUTUMN_RUST       = 13,
    LOOK_NOLAN_CINEMATIC   = 14,
    LOOK_USER_LUT_LIBRARY  = 15,
    LOOK_CUSTOM_CUBE_LUT   = 16
};

enum LutInputSpace : int {
    LUT_INPUT_REC709     = 0,
    LUT_INPUT_SLOG3_CINE = 1,
    LUT_INPUT_APPLE_LOG2 = 2,
    LUT_INPUT_APPLE_LOG1 = 3
};

inline bool uses3DLut(int lookPreset) {
    return lookPreset == LOOK_AUTUMN_RUST ||
           lookPreset == LOOK_NOLAN_CINEMATIC ||
           lookPreset == LOOK_USER_LUT_LIBRARY ||
           lookPreset == LOOK_CUSTOM_CUBE_LUT;
}

// Plain-Old-Data struct passed identically to CUDA kernels and CPU processor.
// Keep fields strictly 4-byte aligned (int / float).
struct ChromaParams {
    // 1. Camera Input
    int   cameraProfile;       // CameraProfile enum (0..6)
    float gamutCompression;    // 0.0 .. 1.0 (default 0.50)

    // 2. Creative Look
    int   lookPreset;          // CreativeLook enum (0..16)
    float lookIntensity;       // 0.0 .. 1.0 (default 0.80)
    int   lutSize;             // 0 if no 3D LUT loaded, else N (e.g. 33)
    int   lutInputSpace;       // LutInputSpace enum (0=Rec709, 1=SLog3, 2=AppleLog2, 3=AppleLog1)
    float lutDomainMin[3];
    float lutDomainMax[3];

    // 3. Basic & Tone
    float exposureEV;          // -4.0 .. +4.0 (default 0.0)
    float contrast;            // -1.0 .. +1.0 (default 0.0)
    float pivot;               //  0.1 ..  0.9 (default 0.435)
    float temperature;         // -1.0 .. +1.0 (default 0.0)
    float tint;                // -1.0 .. +1.0 (default 0.0)
    float highlights;          // -1.0 .. +1.0 (default 0.0)
    float shadows;             // -1.0 .. +1.0 (default 0.0)
    float filmFade;            //  0.0 ..  1.0 (default 0.0)

    // 4. Color Finishing
    float saturation;          // -1.0 .. +1.0 (default 0.0)
    float colorPunch;          // -1.0 .. +1.0 (default 0.15) subtractive film density
    float skinHue;             // -1.0 .. +1.0 (default 0.0)
    float skinRichness;        // -1.0 .. +1.0 (default 0.0)
    float shadowTintHue;       //  0.0 .. 360.0 (degrees)
    float shadowTintAmount;    //  0.0 ..  1.0
    float highlightTintHue;    //  0.0 .. 360.0 (degrees)
    float highlightTintAmount; //  0.0 ..  1.0

    // 5. Film Halation (scene-linear optical scatter)
    int   halationEnabled;     // 0 or 1
    float halationStrength;    // 0.0 .. 1.0
    float halationThreshold;   // 0.1 .. 2.0 (linear threshold)
    float halationRadius;      // 0.0 .. 1.0 (fraction of frame)
    float halationHue;         // -1.0 (deep crimson) .. +1.0 (amber-orange)

    // 6. Film Grain
    int   grainEnabled;        // 0 or 1
    float grainAmount;         // 0.0 .. 1.0
    float grainSize;           // 0.5 .. 3.0
    float grainColor;          // 0.0 (mono) .. 1.0 (chroma dye grain)
    int   frameSeed;           // deterministic per-frame integer seed

    // 7. Vignette & Master Output
    float vignetteAmount;      // 0.0 .. 1.0
    float vignetteSoftness;    // 0.1 .. 1.0
    float masterMix;           // 0.0 .. 1.0
    int   splitCompare;        // 0 or 1

    static ChromaParams makeDefault() {
        ChromaParams p = {};
        p.cameraProfile       = CAM_SONY_A6700_SLOG3_CINE;
        p.gamutCompression    = 0.50f;
        p.lookPreset          = LOOK_KODAK_2383_D65;
        p.lookIntensity       = 0.80f;
        p.lutSize             = 0;
        p.lutInputSpace       = LUT_INPUT_REC709;
        p.lutDomainMin[0] = p.lutDomainMin[1] = p.lutDomainMin[2] = 0.0f;
        p.lutDomainMax[0] = p.lutDomainMax[1] = p.lutDomainMax[2] = 1.0f;

        p.exposureEV          = 0.0f;
        p.contrast            = 0.0f;
        p.pivot               = 0.435f;
        p.temperature         = 0.0f;
        p.tint                = 0.0f;
        p.highlights          = 0.0f;
        p.shadows             = 0.0f;
        p.filmFade            = 0.0f;

        p.saturation          = 0.0f;
        p.colorPunch          = 0.15f;
        p.skinHue             = 0.0f;
        p.skinRichness        = 0.0f;
        p.shadowTintHue       = 210.0f;
        p.shadowTintAmount    = 0.0f;
        p.highlightTintHue    = 45.0f;
        p.highlightTintAmount = 0.0f;

        p.halationEnabled     = 0;
        p.halationStrength    = 0.35f;
        p.halationThreshold   = 0.70f;
        p.halationRadius      = 0.30f;
        p.halationHue         = 0.15f;

        p.grainEnabled        = 0;
        p.grainAmount         = 0.25f;
        p.grainSize           = 1.10f;
        p.grainColor          = 0.35f;
        p.frameSeed           = 0;

        p.vignetteAmount      = 0.0f;
        p.vignetteSoftness    = 0.60f;
        p.masterMix           = 1.0f;
        p.splitCompare        = 0;
        return p;
    }
};

} // namespace dama
"""
with open(params_h, "w", encoding="utf-8") as f:
    f.write(content_params)
print("Updated ChromaParams.h")

# 2. Update ColorScience.h with DJI D-Log M math
cs_h = SRC / "ColorScience.h"
with open(cs_h, "r", encoding="utf-8") as f:
    cs_text = f.read()

# Replace isLogProfile and cameraInputToLinear709
old_islog = """inline bool isLogProfile(int profile) {
    return profile == CAM_SONY_A6700_SLOG3_CINE ||
           profile == CAM_SONY_A6700_SLOG3 ||
           profile == CAM_IPHONE_17_APPLE_LOG2 ||
           profile == CAM_IPHONE_17_APPLE_LOG ||
           profile == CAM_IPHONE_17_HLG;
}"""

new_islog = """inline float dlogMToLinear(float y) {
    if (y <= 0.0392f) {
        return (y > 0.0f) ? (y / 7.84f) : 0.0f;
    }
    float p = (y - 0.584555f) / 0.256663f;
    return std::max(0.0f, (std::pow(10.0f, p) - 0.0108f) / 0.9892f);
}

inline float linearToDLogM(float x) {
    if (x <= 0.005f) {
        return clampf(x * 7.84f, 0.0f, 1.0f);
    }
    float y = 0.256663f * std::log10(x * 0.9892f + 0.0108f) + 0.584555f;
    return clampf(y, 0.0f, 1.0f);
}

inline bool isLogProfile(int profile) {
    return profile == CAM_SONY_A6700_SLOG3_CINE ||
           profile == CAM_SONY_A6700_SLOG3 ||
           profile == CAM_DJI_MINI_5_PRO_DLOGM ||
           profile == CAM_DJI_MINI_5_PRO_HLG ||
           profile == CAM_IPHONE_APPLE_LOG;
}"""

cs_text = cs_text.replace(old_islog, new_islog)

# Update cameraInputToLinear709 switch statement in ColorScience.h
old_cam_switch = """        case CAM_IPHONE_17_APPLE_LOG2: {
            Vec3 lin = {appleLogToLinear(c.x), appleLogToLinear(c.y), appleLogToLinear(c.z)};
            return mat3Mul(M_APPLE_WIDE, lin);
        }
        case CAM_IPHONE_17_APPLE_LOG: {
            Vec3 lin = {appleLogToLinear(c.x), appleLogToLinear(c.y), appleLogToLinear(c.z)};
            return mat3Mul(M_REC2020, lin);
        }
        case CAM_IPHONE_17_HLG: {
            // HLG scene-linear scaled so diffuse white aligns with cinema exposure
            Vec3 lin = {hlgToLinear(c.x) * 1.15f, hlgToLinear(c.y) * 1.15f, hlgToLinear(c.z) * 1.15f};
            return mat3Mul(M_REC2020, lin);
        }"""

new_cam_switch = """        case CAM_DJI_MINI_5_PRO_DLOGM: {
            // DJI Mini 5 Pro 10-bit D-Log M -> Scene Linear (Rec.709 primaries)
            return {dlogMToLinear(c.x), dlogMToLinear(c.y), dlogMToLinear(c.z)};
        }
        case CAM_DJI_MINI_5_PRO_HLG: {
            // DJI Mini 5 Pro 10-bit HDR HLG (Rec.2020 primaries)
            Vec3 lin = {hlgToLinear(c.x) * 1.15f, hlgToLinear(c.y) * 1.15f, hlgToLinear(c.z) * 1.15f};
            return mat3Mul(M_REC2020, lin);
        }
        case CAM_IPHONE_APPLE_LOG: {
            // Apple Log / Rec.2020 (iPhone Log)
            Vec3 lin = {appleLogToLinear(c.x), appleLogToLinear(c.y), appleLogToLinear(c.z)};
            return mat3Mul(M_REC2020, lin);
        }"""

cs_text = cs_text.replace(old_cam_switch, new_cam_switch)

with open(cs_h, "w", encoding="utf-8") as f:
    f.write(cs_text)
print("Updated ColorScience.h with DJI D-Log M and HLG")

# 3. Update CudaKernelSource.h
cuda_h = SRC / "CudaKernelSource.h"
with open(cuda_h, "r", encoding="utf-8") as f:
    cuda_text = f.read()

# Add dlogMToLinear in CUDA
old_cuda_islog = """__device__ __forceinline__ bool isLogProfile(int profile) {
    return profile == 0 || profile == 1 || profile == 3 || profile == 4 || profile == 5;
}"""

new_cuda_islog = """__device__ __forceinline__ float dlogMToLinear(float y) {
    if (y <= 0.0392f) {
        return (y > 0.0f) ? (y / 7.84f) : 0.0f;
    }
    float p = (y - 0.584555f) / 0.256663f;
    return fmaxf(0.0f, (powf(10.0f, p) - 0.0108f) / 0.9892f);
}

__device__ __forceinline__ bool isLogProfile(int profile) {
    return profile == 0 || profile == 1 || profile == 3 || profile == 4 || profile == 5;
}"""

cuda_text = cuda_text.replace(old_cuda_islog, new_cuda_islog)

# Update cameraInputToLinear709 in CUDA
old_cuda_cam = """    } else if (profile == 3) {
        // iPhone 17 Pro Max Apple Log 2 / Apple Wide Gamut
        Vec3 lin = v3(appleLogToLinear(c.x), appleLogToLinear(c.y), appleLogToLinear(c.z));
        return mat3Mul(
            +1.70728038f, -0.51901992f, -0.18826046f,
            -0.12501075f, +1.31466237f, -0.18965162f,
            -0.04362433f, -0.19121437f, +1.23483871f, lin);
    } else if (profile == 4) {
        // iPhone Apple Log / Rec.2020
        Vec3 lin = v3(appleLogToLinear(c.x), appleLogToLinear(c.y), appleLogToLinear(c.z));
        return mat3Mul(
            +1.66049100f, -0.58764114f, -0.07284986f,
            -0.12455047f, +1.13289990f, -0.00834942f,
            -0.01815076f, -0.10057890f, +1.11872966f, lin);
    } else if (profile == 5) {
        // iPhone HLG
        Vec3 lin = v3(hlgToLinear(c.x) * 1.15f, hlgToLinear(c.y) * 1.15f, hlgToLinear(c.z) * 1.15f);
        return mat3Mul(
            +1.66049100f, -0.58764114f, -0.07284986f,
            -0.12455047f, +1.13289990f, -0.00834942f,
            -0.01815076f, -0.10057890f, +1.11872966f, lin);"""

new_cuda_cam = """    } else if (profile == 3) {
        // DJI Mini 5 Pro D-Log M (10-bit)
        return v3(dlogMToLinear(c.x), dlogMToLinear(c.y), dlogMToLinear(c.z));
    } else if (profile == 4) {
        // DJI Mini 5 Pro HLG / Rec.2020
        Vec3 lin = v3(hlgToLinear(c.x) * 1.15f, hlgToLinear(c.y) * 1.15f, hlgToLinear(c.z) * 1.15f);
        return mat3Mul(
            +1.66049100f, -0.58764114f, -0.07284986f,
            -0.12455047f, +1.13289990f, -0.00834942f,
            -0.01815076f, -0.10057890f, +1.11872966f, lin);
    } else if (profile == 5) {
        // Apple Log / Rec.2020 (iPhone Log)
        Vec3 lin = v3(appleLogToLinear(c.x), appleLogToLinear(c.y), appleLogToLinear(c.z));
        return mat3Mul(
            +1.66049100f, -0.58764114f, -0.07284986f,
            -0.12455047f, +1.13289990f, -0.00834942f,
            -0.01815076f, -0.10057890f, +1.11872966f, lin);"""

cuda_text = cuda_text.replace(old_cuda_cam, new_cuda_cam)

with open(cuda_h, "w", encoding="utf-8") as f:
    f.write(cuda_text)
print("Updated CudaKernelSource.h with DJI D-Log M CUDA kernel")

# 4. Update UserLutLibrary.cpp
user_lut_cpp = SRC / "UserLutLibrary.cpp"
with open(user_lut_cpp, "r", encoding="utf-8") as f:
    ul_text = f.read()
ul_text = ul_text.replace(r'L"DaMA Chroma LUTs"', r'L"PLF Grading LUTs"')
with open(user_lut_cpp, "w", encoding="utf-8") as f:
    f.write(ul_text)
print("Updated UserLutLibrary.cpp to Documents\\PLF Grading LUTs")

# 5. Update PLFGradingPlugin.h
plf_h = SRC / "PLFGradingPlugin.h"
plf_h_content = """#pragma once
#include "ofxsImageEffect.h"

class PLFGradingPluginFactory : public OFX::PluginFactoryHelper<PLFGradingPluginFactory>
{
public:
    PLFGradingPluginFactory();
    virtual void load() {}
    virtual void unload() {}
    virtual void describe(OFX::ImageEffectDescriptor& p_Desc);
    virtual void describeInContext(OFX::ImageEffectDescriptor& p_Desc, OFX::ContextEnum p_Context);
    virtual OFX::ImageEffect* createInstance(OfxImageEffectHandle p_Handle, OFX::ContextEnum p_Context);
};
"""
with open(plf_h, "w", encoding="utf-8") as f:
    f.write(plf_h_content)
print("Updated PLFGradingPlugin.h")

# 6. Update PLFGradingPlugin.cpp
plf_cpp = SRC / "PLFGradingPlugin.cpp"
with open(plf_cpp, "r", encoding="utf-8") as f:
    plf_text = f.read()

# Replace header include and names
plf_text = plf_text.replace('#include "DaMAChromaPlugin.h"', '#include "PLFGradingPlugin.h"')
plf_text = plf_text.replace('#define kPluginName        "DaMA Chroma"', '#define kPluginName        "PLF Grading"')
plf_text = plf_text.replace('#define kPluginGrouping    "DaMA"', '#define kPluginGrouping    "PLF Film Lab"')
plf_text = plf_text.replace(
    '#define kPluginDescription "All-in-one Cinema Color Grading & Film Emulation for Sony A6700 & iPhone 17 Pro Max (CUDA GPU)"',
    '#define kPluginDescription "All-in-one Cinema Color Grading & Film Emulation for Sony a6700 & DJI Mini 5 Pro (CUDA GPU)"'
)
plf_text = plf_text.replace('#define kPluginIdentifier  "com.DaMA.Chroma"', '#define kPluginIdentifier  "com.PLF.Grading"')

plf_text = plf_text.replace('class DaMAChromaPlugin', 'class PLFGradingPlugin')
plf_text = plf_text.replace('DaMAChromaPlugin::', 'PLFGradingPlugin::')
plf_text = plf_text.replace('DaMAChromaPluginFactory::', 'PLFGradingPluginFactory::')
plf_text = plf_text.replace('DaMAChromaPluginFactory', 'PLFGradingPluginFactory')
plf_text = plf_text.replace('new DaMAChromaPlugin', 'new PLFGradingPlugin')

# Replace camera dropdown options
old_cam_options = """    camChoice->appendOption("Sony A6700 - S-Log3 / S-Gamut3.Cine");
    camChoice->appendOption("Sony A6700 - S-Log3 / S-Gamut3");
    camChoice->appendOption("Sony A6700 - S-Cinetone (Rec.709)");
    camChoice->appendOption("iPhone 17 Pro Max - Apple Log 2 (Apple Gamut)");
    camChoice->appendOption("iPhone 17 Pro Max - Apple Log (Rec.2020)");
    camChoice->appendOption("iPhone 17 Pro Max - HDR HLG (Rec.2020)");
    camChoice->appendOption("Rec.709 (Already Converted)");"""

new_cam_options = """    camChoice->appendOption("Sony a6700 - S-Log3 / S-Gamut3.Cine");
    camChoice->appendOption("Sony a6700 - S-Log3 / S-Gamut3");
    camChoice->appendOption("Sony a6700 - S-Cinetone (Rec.709)");
    camChoice->appendOption("DJI Mini 5 Pro - D-Log M (10-bit)");
    camChoice->appendOption("DJI Mini 5 Pro - HLG (Rec.2020)");
    camChoice->appendOption("Apple Log - Rec.2020 (iPhone Log)");
    camChoice->appendOption("Rec.709 Standard (Already Converted)");"""

plf_text = plf_text.replace(old_cam_options, new_cam_options)

# Replace LUT texts
plf_text = plf_text.replace("Documents\\\\DaMA Chroma LUTs", "Documents\\\\PLF Grading LUTs")
plf_text = plf_text.replace("DaMA Chroma LUTs", "PLF Grading LUTs")
plf_text = plf_text.replace("DaMA Folder", "PLF Folder")

with open(plf_cpp, "w", encoding="utf-8") as f:
    f.write(plf_text)
print("Updated PLFGradingPlugin.cpp")

# 7. Update CMakeLists.txt
cm_file = BASE / "CMakeLists.txt"
cm_content = """cmake_minimum_required(VERSION 3.20)
project(PLFGrading LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
# Statically link MSVC runtime so the plugin works on ANY Windows PC without VC++ Redistributable!
set(CMAKE_MSVC_RUNTIME_LIBRARY "MultiThreaded$<$<CONFIG:Debug>:Debug>")

set(OFX_SDK_ROOT "C:/ProgramData/Blackmagic Design/DaVinci Resolve/Support/Developer/OpenFX")
set(OFX_INCLUDE_DIR "${OFX_SDK_ROOT}/OpenFX-1.4/include")
set(OFX_SUPPORT_INC "${OFX_SDK_ROOT}/Support/include")
set(OFX_SUPPORT_LIB "${OFX_SDK_ROOT}/Support/Library")

set(OFX_SUPPORT_SOURCES
    "${OFX_SUPPORT_LIB}/ofxsCore.cpp"
    "${OFX_SUPPORT_LIB}/ofxsImageEffect.cpp"
    "${OFX_SUPPORT_LIB}/ofxsInteract.cpp"
    "${OFX_SUPPORT_LIB}/ofxsLog.cpp"
    "${OFX_SUPPORT_LIB}/ofxsMultiThread.cpp"
    "${OFX_SUPPORT_LIB}/ofxsParams.cpp"
    "${OFX_SUPPORT_LIB}/ofxsProperty.cpp"
    "${OFX_SUPPORT_LIB}/ofxsPropertyValidation.cpp"
)

add_library(PLFGrading SHARED
    ${OFX_SUPPORT_SOURCES}
    src/BuiltinLuts.cpp
    src/CubeLutLoader.cpp
    src/CudaEngine.cpp
    src/UserLutLibrary.cpp
    src/PLFGradingPlugin.cpp
)

target_link_libraries(PLFGrading PRIVATE comdlg32 shell32 ole32)

target_include_directories(PLFGrading PRIVATE
    "${CMAKE_CURRENT_SOURCE_DIR}/src"
    "${OFX_INCLUDE_DIR}"
    "${OFX_SUPPORT_INC}"
)

target_compile_definitions(PLFGrading PRIVATE
    WIN32
    _WINDOWS
    _USRDLL
    NOMINMAX
    _CRT_SECURE_NO_WARNINGS
)

if(MSVC)
    target_compile_options(PLFGrading PRIVATE /O2 /Oi /GL /fp:fast /W3 /wd4244 /wd4267 /wd4996)
    target_link_options(PLFGrading PRIVATE /LTCG)
endif()

set_target_properties(PLFGrading PROPERTIES
    PREFIX ""
    OUTPUT_NAME "PLF_Grading"
    SUFFIX ".ofx"
)

set(BUNDLE_DIR "${CMAKE_BINARY_DIR}/PLF_Grading.ofx.bundle")
set(BUNDLE_WIN64 "${BUNDLE_DIR}/Contents/Win64")
set(BUNDLE_RES "${BUNDLE_DIR}/Contents/Resources")

add_custom_command(TARGET PLFGrading POST_BUILD
    COMMAND ${CMAKE_COMMAND} -E make_directory "${BUNDLE_WIN64}"
    COMMAND ${CMAKE_COMMAND} -E make_directory "${BUNDLE_RES}"
    COMMAND ${CMAKE_COMMAND} -E copy_if_different "$<TARGET_FILE:PLFGrading>" "${BUNDLE_WIN64}/PLF_Grading.ofx"
    COMMENT "Packaging PLF_Grading.ofx.bundle..."
)

# Standalone GPU + Color Science Verification Test Executable
add_executable(test_gpu_pipeline
    tests/test_gpu_pipeline.cpp
    src/BuiltinLuts.cpp
    src/CubeLutLoader.cpp
    src/CudaEngine.cpp
    src/UserLutLibrary.cpp
)

target_link_libraries(test_gpu_pipeline PRIVATE comdlg32 shell32 ole32)

target_include_directories(test_gpu_pipeline PRIVATE
    "${CMAKE_CURRENT_SOURCE_DIR}/src"
)

target_compile_definitions(test_gpu_pipeline PRIVATE
    WIN32
    NOMINMAX
    _CRT_SECURE_NO_WARNINGS
)

if(MSVC)
    target_compile_options(test_gpu_pipeline PRIVATE /O2 /W3 /wd4244 /wd4267 /wd4996)
endif()
"""
with open(cm_file, "w", encoding="utf-8") as f:
    f.write(cm_content)
print("Updated CMakeLists.txt")

# 8. Update install_to_resolve.bat
bat_file = BASE / "install_to_resolve.bat"
bat_content = """@echo off
setlocal
echo ====================================================
echo  PLF Grading OFX - Installer per DaVinci Resolve
echo  Setup: Sony a6700 (S-Log3) + DJI Mini 5 Pro (D-Log M)
echo ====================================================

:: Controlla privilegi amministratore e rilancia con UAC se necessario
net session >nul 2>&1
if %errorlevel% neq 0 (
    echo Richiesta permessi amministratore per copiare in Program Files...
    powershell -Command "Start-Process '%~f0' -Verb RunAs"
    exit /b
)

set "SRC=%~dp0build\PLF_Grading.ofx.bundle"
set "DST=C:\Program Files\Common Files\OFX\Plugins\PLF_Grading.ofx.bundle"

if not exist "%SRC%\Contents\Win64\PLF_Grading.ofx" (
    echo [ERRORE] Bundle non trovato in: %SRC%
    echo Esegui prima la compilazione con cmake --build build --config Release
    pause
    exit /b 1
)

if not exist "C:\Program Files\Common Files\OFX\Plugins" (
    mkdir "C:\Program Files\Common Files\OFX\Plugins"
)

if exist "%DST%" (
    rmdir /S /Q "%DST%"
)

xcopy /E /I /Y "%SRC%" "%DST%" >nul
if %errorlevel% neq 0 (
    echo [ERRORE] Copia fallita!
    pause
    exit /b 1
)

echo.
echo [OK] PLF Grading installato con successo in:
echo      %DST%
echo.
echo Ora avvia DaVinci Resolve e lo troverai nella pagina Color in:
echo      Effects ^> OpenFX ^> Filters ^> PLF Film Lab ^> PLF Grading
echo.
pause
"""
with open(bat_file, "w", encoding="utf-8") as f:
    f.write(bat_content)
print("Updated install_to_resolve.bat")

# 9. Update tests/test_gpu_pipeline.cpp
test_file = TESTS / "test_gpu_pipeline.cpp"
with open(test_file, "r", encoding="utf-8") as f:
    t_text = f.read()

# Replace header banner
t_text = t_text.replace("=== DaMA Chroma GPU & Color Science Verification ===", "=== PLF Grading GPU & Color Science Verification ===")
t_text = t_text.replace('[CST] iPhone AppleLog2 18% -> linear', '[CST] DJI Mini 5 Pro D-Log M 18% -> linear')
# Change test 2 from appleLogToLinear to dlogMToLinear
t_text = t_text.replace(
    'float apple18 = dama::appleLogToLinear(0.505f);',
    'float apple18 = dama::dlogMToLinear(0.398765f);'
)

with open(test_file, "w", encoding="utf-8") as f:
    f.write(t_text)
print("Updated test_gpu_pipeline.cpp")

print("\nALL PLF GRADING SOURCE FILES REFACTORED SUCCESSFULLY!")
