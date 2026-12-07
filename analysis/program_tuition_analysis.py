# GitHub: https://github.com/ChrissyLing/study-program-finder
# Live App: https://graduate-programs-index.netlify.app/?lang=en
# Author: Lingyun Zhu | Python Programming Supplement (430 Graduate Programs)
# 1. Import standard & scientific libraries
import json
from pathlib import Path
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from scipy.stats import spearmanr
DATA = Path(__file__).resolve().parents[1] / "data"
PAL = {"US": "#800000", "UK": "#2C5E8A", "Singapore": "#4E6E52", "HongKong": "#B07D3C"}
TAG_RE = r"\b(?:DataScience|AI|Analytics|BA|MSBA|CS)\b"
# 2. Define custom type-normalization & group-analysis functions
def normalize_duration_months(value: float, unit: object) -> float:
    """Standardize duration units (months, year, semesters) to months."""
    m = {"months": 1.0, "year": 12.0, "years": 12.0, "semesters": 4.0}
    f = m.get(unit.strip().lower()) if isinstance(unit, str) else None
    return float(value) * f if f and pd.notna(value) else np.nan
def normalize_gre_policy(val: object) -> str:
    """Reconcile mixed boolean, string, and NaN GRE values into four labels."""
    s = "" if pd.isna(val) else str(val).strip().lower()
    req, no = {"true", "1", "required"}, {"false", "0", "not required"}
    return ("Required" if s in req else "Not Required" if s in no
            else "Optional" if s == "optional" else "Unspecified")
def summarize_by_group(df: pd.DataFrame, col: str) -> pd.DataFrame:
    """Return n, median/IQR USD, monthly USD, median QS/IELTS, and rho."""
    g = df.groupby(col, observed=True)
    out = g.agg(n=("tuition_usd", "size"), median_usd=("tuition_usd", "median"),
                iqr_usd=("tuition_usd", lambda x: x.quantile(.75) - x.quantile(.25)),
                monthly_usd=("monthly_usd", "median"), median_qs=("qs_rank", "median"),
                median_ielts=("min_ielts", "median"))
    out["spearman_rho"] = [spearmanr(s["qs_rank"], s["tuition_usd"])[0] for _, s in g]
    return out.round({"median_usd": 0, "iqr_usd": 0, "monthly_usd": 0,
                      "median_qs": 0, "median_ielts": 1, "spearman_rho": 3})
# 3. Ingest CSV & FX rates; manage numeric, datetime, categorical & boolean dtypes
df = pd.read_csv(DATA / "programs.csv").drop_duplicates("program_id")
fx = json.loads((DATA / "fx_rates_fallback.json").read_text())["rates"]
for c in ("qs_rank", "tuition_amount", "min_ielts"):
    df[c] = pd.to_numeric(df[c], errors="coerce")
df["last_verified"] = pd.to_datetime(df["last_verified"], errors="coerce")
tiers = ["top", "high", "mid", "accessible"]
df["selectivity_tier"] = pd.Categorical(df["selectivity_tier"], tiers, ordered=True)
df["is_data_ai"] = df["tags"].fillna("").str.contains(TAG_RE)
# 4. Wrangle multi-currency tuition & heterogeneous duration units
df["gre_policy"] = df["gre_required"].map(normalize_gre_policy)
df["duration_mo"] = [normalize_duration_months(v, u)
                     for v, u in zip(df["duration_value"], df["duration_unit"])]
df["tuition_usd"] = df["tuition_amount"] / df["tuition_currency"].map(fx)
df["monthly_usd"] = df["tuition_usd"] / df["duration_mo"]
valid = df[df["tuition_usd"].gt(0)].copy()
# 5. Execute group-level statistical analysis with custom function
reg_tbl = summarize_by_group(valid, "region").sort_values("median_usd")[::-1]
tier_tbl = summarize_by_group(valid, "selectivity_tier")
rho_all, p_all = spearmanr(valid["qs_rank"], valid["tuition_usd"])
trk = valid.groupby("is_data_ai")["tuition_usd"].agg(["count", "median"]).round(0)
print(f"N={len(df)}/{len(valid)} | GRE={df['gre_policy'].value_counts().to_dict()}")
print(f"Dtypes: qs={df['qs_rank'].dtype}, tier=cat, dt={df['last_verified'].dtype}")
print(f"\n[Region]\n{reg_tbl.to_string()}\n\n[Tier]\n{tier_tbl.to_string()}"
      f"\n\nPooled rho={rho_all:.3f} (p={p_all:.2f})\n{trk.to_string()}")
# 6. Visualize regional distributions & log-rank relationship (300 DPI)
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10.8, 4.15), dpi=300)
order, rng = list(reg_tbl.index)[::-1], np.random.default_rng(42)
grps = [valid.loc[valid["region"] == r, "tuition_usd"].values / 1e3 for r in order]
# Panel A: Horizontal boxplot + jitter; Panel B: Log-QS scatter, trend & note
bp = ax1.boxplot(grps, orientation="horizontal", widths=0.5, patch_artist=True,
                 showfliers=False, medianprops={"color": "#111", "lw": 1.8})
for i, (box, r, v) in enumerate(zip(bp["boxes"], order, grps), 1):
    box.set(facecolor=PAL[r], alpha=0.28, edgecolor=PAL[r])
    ax1.scatter(v, rng.normal(i, 0.08, len(v)), s=11, alpha=0.45, c=PAL[r])
    ax1.text(np.median(v), i + 0.34, f"${np.median(v):.1f}k", ha="center", size=7.8, weight="bold")
    ax2.scatter(valid.loc[valid["region"] == r, "qs_rank"], v, s=20, alpha=0.62,
                c=PAL[r], label=r.replace("HongKong", "Hong Kong"), edgecolors="white")
ax1.set_yticks(range(1, 5), [f"{r.replace('HongKong', 'Hong Kong')}\n(n={len(g)})"
                             for r, g in zip(order, grps)])
ax1.set(xlabel="Total Tuition (USD, $K)", title="A. Regional Tuition Distribution")
xs = np.geomspace(valid["qs_rank"].min(), valid["qs_rank"].max(), 80)
b1, b0 = np.polyfit(np.log10(valid["qs_rank"]), valid["tuition_usd"] / 1e3, 1)
ax2.plot(xs, b1 * np.log10(xs) + b0, "--", color="#333", lw=1.2, alpha=0.8)
ax2.set(xscale="log", ylim=(8, 158), xlabel="QS 2026 World Rank",
        ylabel="Total Tuition (USD, $K)", title="B. QS Rank vs. Total Tuition")
tx = [1, 5, 10, 25, 50, 100, 250, 500, 1000]
ax2.set_xticks(tx, [str(t) for t in tx])
ax2.minorticks_off()
r_min, r_max = reg_tbl["spearman_rho"].min(), reg_tbl["spearman_rho"].max()
note = f"Pooled rho = {rho_all:.3f} (p = {p_all:.2f})\nWithin: {r_min:.2f} to {r_max:.2f}"
ax2.text(0.97, 0.95, note, transform=ax2.transAxes, ha="right", va="top", size=8,
         bbox={"boxstyle": "round,pad=0.3", "fc": "white", "ec": "#ccc", "alpha": .9})
ax2.legend(frameon=True, facecolor="white", edgecolor="none",
           framealpha=0.88, fontsize=7.8, loc="lower left", ncol=2)
for ax in (ax1, ax2):
    ax.spines[["top", "right"]].set_visible(False)
    ax.grid(True, ls="--", alpha=0.28)
fig.tight_layout()
fig.savefig(Path(__file__).with_suffix(".png"), dpi=300)
