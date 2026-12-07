# %% Setup, helpers, and data cleaning
# GitHub: https://github.com/ChrissyLing/study-program-finder
# Live App: https://graduate-programs-index.netlify.app/?lang=en
# Author: Lingyun Zhu
import json
from pathlib import Path
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from scipy.stats import spearmanr
DATA_DIR = Path(__file__).resolve().parents[1] / "data"
REGION_COLORS = {"US": "#800000", "UK": "#2C5E8A",
                 "Singapore": "#4E6E52", "HongKong": "#B07D3C"}
DATA_AI_PATTERN = r"\b(?:DataScience|AI|Analytics|BA|MSBA|CS)\b"
def normalize_duration_months(value, unit):
    # 1 semester = 4 instructional months
    unit_map = {"months": 1.0, "year": 12.0, "years": 12.0, "semesters": 4.0}
    if pd.isna(value) or not isinstance(unit, str):
        return np.nan
    factor = unit_map.get(unit.strip().lower())
    return float(value) * factor if factor is not None else np.nan
def normalize_gre_policy(value):
    text = "" if pd.isna(value) else str(value).strip().lower()
    if text in {"true", "1", "required"}:
        return "Required"
    if text in {"false", "0", "not required"}:
        return "Not Required"
    return "Optional" if text == "optional" else "Unspecified"
def summarize_by_group(data, col):
    grp = data.groupby(col, observed=True)
    out = grp.agg(n=("tuition_usd", "size"), median_usd=("tuition_usd", "median"),
        iqr_usd=("tuition_usd", lambda val: val.quantile(.75) - val.quantile(.25)),
        monthly_usd=("monthly_usd", "median"), median_qs=("qs_rank", "median"),
        median_ielts=("min_ielts", "median"))
    out["spearman_rho"] = [
        spearmanr(sub["qs_rank"], sub["tuition_usd"])[0] for _, sub in grp]
    return out.round({"median_usd": 0, "iqr_usd": 0, "monthly_usd": 0,
                      "median_qs": 0, "median_ielts": 1, "spearman_rho": 3})
df = pd.read_csv(DATA_DIR / "programs.csv").drop_duplicates("program_id")
fx_rates = json.loads((DATA_DIR / "fx_rates_fallback.json").read_text())["rates"]
for col in ("qs_rank", "tuition_amount", "min_ielts"):
    df[col] = pd.to_numeric(df[col], errors="coerce")
df["last_verified"] = pd.to_datetime(df["last_verified"], errors="coerce")
df["selectivity_tier"] = pd.Categorical(
    df["selectivity_tier"], ["top", "high", "mid", "accessible"], ordered=True)
df["is_data_ai"] = df["tags"].fillna("").str.contains(DATA_AI_PATTERN, case=False)
df["gre_policy"] = df["gre_required"].map(normalize_gre_policy)
df["duration_months"] = [normalize_duration_months(val, unit) for val, unit in
                         zip(df["duration_value"], df["duration_unit"])]
df["tuition_usd"] = df["tuition_amount"] / df["tuition_currency"].map(fx_rates)
df["monthly_usd"] = np.where(
    df["duration_months"] > 0, df["tuition_usd"] / df["duration_months"], np.nan)
valid = df[(df["tuition_usd"] > 0) & (df["qs_rank"] > 0)].copy()

# %% Group-level analysis and summary tables
reg = summarize_by_group(valid, "region").sort_values("median_usd", ascending=False)
tier_tbl = summarize_by_group(valid, "selectivity_tier")
rho_all, p_all = spearmanr(valid["qs_rank"], valid["tuition_usd"])
track_tbl = (valid.groupby("is_data_ai")["tuition_usd"]
             .agg(["count", "median"]).round(0))
ver_min = df["last_verified"].min().strftime("%Y-%m-%d")
ver_max = df["last_verified"].max().strftime("%Y-%m-%d")
print(f"N={len(df)}/{len(valid)} (verified {ver_min} to {ver_max})")
print(f"GRE={df['gre_policy'].value_counts().to_dict()}")
print(f"\n[Region]\n{reg.to_string()}\n\n[Tier]\n{tier_tbl.to_string()}")
print(f"\nPooled rho={rho_all:.3f} (p={p_all:.2f})\n{track_tbl.to_string()}")

# %% Regional distribution and QS rank visualization
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10.5, 3.6), layout="constrained")
order = list(reg.index)[::-1]
rng = np.random.default_rng(42)
groups = [valid[valid["region"] == region]["tuition_usd"].values / 1e3
          for region in order]
bp = ax1.boxplot(groups, orientation="horizontal", patch_artist=True,
                 showfliers=False, medianprops={"color": "#111", "lw": 1.5})
for pos, (box, region, vals) in enumerate(zip(bp["boxes"], order, groups), 1):
    hue = REGION_COLORS[region]
    box.set(facecolor=hue, alpha=0.3, edgecolor=hue)
    ax1.scatter(vals, rng.normal(pos, 0.08, len(vals)), s=12, alpha=0.4, c=hue)
    ax1.text(np.median(vals), pos + 0.35, f"${np.median(vals):.1f}k",
             ha="center", size=8, weight="bold")
ax1.set_yticks(range(1, len(order) + 1), [f"{region.replace('HongKong', 'Hong Kong')}"
               f"\n(n={len(vals)})" for region, vals in zip(order, groups)])
ax1.set(xlabel="Total Tuition (USD, $K)", title="A. Regional Tuition Distribution")
for region in reg.index:
    sub = valid[valid["region"] == region]
    ax2.scatter(sub["qs_rank"], sub["tuition_usd"] / 1e3, s=20, alpha=0.6,
                c=REGION_COLORS[region],
                label=region.replace("HongKong", "Hong Kong"))
qs_grid = np.geomspace(valid["qs_rank"].min(), valid["qs_rank"].max(), 80)
b1, b0 = np.polyfit(np.log10(valid["qs_rank"]), valid["tuition_usd"] / 1e3, 1)
ax2.plot(qs_grid, b1 * np.log10(qs_grid) + b0, "--", color="#333", lw=1.5)
y_top = (valid["tuition_usd"].max() / 1e3) * 1.1
ax2.set(xscale="log", ylim=(8, y_top), xlabel="QS 2026 World Rank",
        ylabel="Total Tuition (USD, $K)", title="B. QS Rank vs. Total Tuition")
ax2.set_xticks([1, 5, 10, 25, 50, 100, 250, 500, 1000],
               ["1", "5", "10", "25", "50", "100", "250", "500", "1000"])
ax2.minorticks_off()
note = (f"Pooled rho = {rho_all:.3f} (p = {p_all:.2f})\n"
        f"Within: {reg['spearman_rho'].min():.2f} to {reg['spearman_rho'].max():.2f}")
ax2.text(0.97, 0.95, note, transform=ax2.transAxes, ha="right", va="top", size=8,
         bbox={"boxstyle": "round,pad=0.3", "fc": "white", "ec": "#ccc"})
ax2.legend(framealpha=0.9, fontsize=8, loc="lower left", ncol=2)
for ax in (ax1, ax2):
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    ax.grid(True, ls="--", alpha=0.3)
fig.savefig(Path(__file__).with_suffix(".png"), dpi=300)
