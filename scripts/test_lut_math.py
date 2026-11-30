import numpy as np
import colorsys

def slog3_to_linear(val):
    """Converts S-Log3 [0, 1] to scene linear reflectance."""
    y = np.clip(val, 0.0, 1.0)
    y_cut = 171.2102946643160 / 1023.0
    if y >= y_cut:
        return (10.0 ** ((y * 1023.0 - 420.0) / 261.5)) * 0.19 - 0.01
    else:
        return (y * 1023.0 - 95.0) * 0.01125000 / (171.2102946643160 - 95.0)

# Matrix S-Gamut3.Cine to Rec.709
M_SGAMUT3CINE_TO_REC709 = np.array([
    [ 1.65256, -0.55152, -0.10104],
    [-0.12456,  1.11545,  0.00911],
    [-0.01252, -0.05523,  1.06775]
], dtype=np.float64)

def linear_to_rec709_gamma(x):
    """Standard ITU-R BT.709 OETF."""
    x = max(0.0, x)
    if x < 0.018:
        return 4.5 * x
    else:
        return 1.099 * (x ** 0.45) - 0.099

# Test values
print("Testing S-Log3 transfer:")
for code in [0.0, 95/1023, 171.21/1023, 420/1023, 0.6, 0.8, 1.0]:
    lin = slog3_to_linear(code)
    print(f"Code {code:.4f} -> Linear: {lin:.6f}")
