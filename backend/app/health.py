def heat_index(temp: float, rh: float) -> float:
    return temp + (0.33 * rh) - 4

def heat_risk(hi: float) -> str:
    if hi < 32: return "Low"
    if hi < 40: return "Moderate"
    if hi < 54: return "High"
    return "Extreme"
