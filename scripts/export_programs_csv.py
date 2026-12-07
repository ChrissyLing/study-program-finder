#!/usr/bin/env python3
"""Export all 430 graduate programs from data/programs.json to data/programs.csv."""

import csv
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INPUT_JSON = ROOT / "data" / "programs.json"
OUTPUT_CSV = ROOT / "data" / "programs.csv"

COLUMNS = [
    "program_id",
    "region",
    "country",
    "city",
    "university_en",
    "program_en",
    "tags",
    "qs_rank",
    "us_rank",
    "tuition_currency",
    "tuition_amount",
    "tuition_period",
    "duration_value",
    "duration_unit",
    "min_ielts",
    "min_toefl",
    "gre_required",
    "selectivity_tier",
    "last_verified",
]


def flatten_program(record: dict) -> dict:
    univ = record.get("university") or {}
    prog = record.get("program") or {}
    qs = record.get("qs") or {}
    tuition = record.get("tuition") or {}
    duration = record.get("duration") or {}
    us_rank_obj = univ.get("us_rank") or {}
    verified = (
        tuition.get("last_verified")
        or qs.get("last_verified")
        or (record.get("deadline") or {}).get("last_verified")
        or ""
    )
    return {
        "program_id": record.get("id", ""),
        "region": record.get("region", ""),
        "country": record.get("country", ""),
        "city": record.get("city", ""),
        "university_en": univ.get("name_en", ""),
        "program_en": prog.get("name_en", ""),
        "tags": "|".join(prog.get("tags") or []),
        "qs_rank": qs.get("rank"),
        "us_rank": us_rank_obj.get("rank"),
        "tuition_currency": tuition.get("currency") or "",
        "tuition_amount": tuition.get("amount"),
        "tuition_period": tuition.get("period") or "",
        "duration_value": duration.get("value"),
        "duration_unit": duration.get("unit") or "",
        "min_ielts": record.get("min_ielts"),
        "min_toefl": record.get("min_toefl"),
        "gre_required": record.get("gre_required"),
        "selectivity_tier": record.get("selectivity_tier") or "",
        "last_verified": verified,
    }


def main() -> None:
    with INPUT_JSON.open("r", encoding="utf-8") as fh:
        payload = json.load(fh)
    programs = payload.get("programs", [])
    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT_CSV.open("w", encoding="utf-8", newline="") as fh:
        writer = csv.DictWriter(fh, fieldnames=COLUMNS)
        writer.writeheader()
        for item in programs:
            writer.writerow(flatten_program(item))
    print(f"Exported {len(programs)} programs to {OUTPUT_CSV}")


if __name__ == "__main__":
    main()
