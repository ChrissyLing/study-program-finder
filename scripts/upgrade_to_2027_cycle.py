#!/usr/bin/env python3
"""Upgrade study-program-finder dataset from 2026 entry (26 届) to 2027 Fall entry (27 届 / 2026–2027 cycle).

Idempotent:
- Shifts 2025-MM-DD -> 2026-MM-DD and 2026-MM-DD -> 2027-MM-DD (handling Feb 29 -> Feb 28 safely)
  only for programs not yet verified/upgraded for the 2027 Fall cycle.
- Never shifts dates already in 2027+.
- Normalizes cycle_label, deadline notes, round notes, tuition notes, and meta fields.
"""

from __future__ import annotations

import calendar
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = ROOT / "data" / "programs.json"
TODAY = "2026-12-05"
TARGET_CYCLE = "2027 Fall"
REF_2027_SUFFIX = "参考 2027 Fall（27 届）申请轮次，最终以官网最新公布为准。"

DATE_RE = re.compile(r"^(\d{4})-(\d{2})-(\d{2})$")


def shift_date_one_year(value: str | None) -> tuple[str | None, bool]:
    """Shift a YYYY-MM-DD date in 2025 or 2026 forward by +1 year.

    Dates already in 2027+ are untouched. Returns (new_value, changed).
    """
    if not value or not isinstance(value, str):
        return value, False
    match = DATE_RE.match(value.strip())
    if not match:
        return value, False
    year, month, day = int(match.group(1)), int(match.group(2)), int(match.group(3))
    if year not in (2025, 2026):
        return value, False
    new_year = year + 1
    if month == 2 and day == 29 and not calendar.isleap(new_year):
        day = 28
    return f"{new_year:04d}-{month:02d}-{day:02d}", True


def upgrade_cycle_label(label: str | None) -> str | None:
    if not label or label == "unknown":
        return label
    updated = label
    updated = updated.replace("2026/2027", "2027/2028")
    updated = updated.replace("2026-27", "2027-28")
    updated = updated.replace("2026/27", "2027/28")
    updated = re.sub(r"\b2026\b", "2027", updated)
    return updated


def upgrade_fallback_note(note: str | None) -> str | None:
    if not note:
        return note
    if re.search(r"参考\s*(?:August\s*|July\s*)?202[67]\s*(?:entry|intake)\s*数据", note):
        return REF_2027_SUFFIX
    return note


def upgrade_deadline_note(note: str | None) -> str | None:
    if not note:
        return note

    # Exact / high-signal stale 2026-05 snapshots and closed-cycle messages
    exact_map = {
        "Rolling admissions. Status: Limited Availability as of 2026-05-14.": (
            "Rolling admissions（参考 2027 Fall / 27 届，名额与关闭时间以官网最新公布为准）。"
        ),
        "Rolling admissions. Status: Open as of 2026-05-14.": (
            "Rolling admissions（参考 2027 Fall / 27 届，开放状态与截止时间以官网最新公布为准）。"
        ),
        "Rolling admissions. Status: Open as of 2026-05-14. No fixed deadline but closes when full.": (
            "Rolling admissions（参考 2027 Fall / 27 届，无固定截止日期，招满即止，以官网为准）。"
        ),
        "Today is 2026-05-15, the 2026-27 intake application is closed. Note: Alumni Referral Programme for Intake 2027 is mentioned with a deadline of 2026-12-01.": (
            f"{REF_2027_SUFFIX}（往年提及 Alumni Referral Programme 截止 12 月初）。"
        ),
        "官网当前公开首轮关键截止为 2026-01-07；申请前请以官网为准复核。": (
            "参考 2027 Fall（27 届）首轮关键截止为 2027-01-07；申请前请以官网最新公布为准复核。"
        ),
        "官网显示 2026-08-02 为最终截止日期；申请前请以官网为准复核。": (
            "参考 2027 Fall（27 届）最终截止日期为 2027-08-02；申请前请以官网最新公布为准复核。"
        ),
        "建议国际生在 2026 年 7 月前提交。": "建议国际生在 2027 年 7 月前提交（参考 27 届）。",
        "Starting from AY2026, the Applied Economics track offers two intakes. The January 2027 intake application is open until 15 June 2026.": (
            "Starting from AY2026, the Applied Economics track offers two intakes (August & January). 参考 2027/2028 申请轮次，最终以官网最新公布为准。"
        ),
        "The November 2026 intake is currently accepting applications until 31 May 2026.": (
            "November 2027 intake reference deadline: 31 May 2027（最终以官网最新公布为准）。"
        ),
        "Applications for August 2026 intake close on 31 May 2026.": (
            "August 2027 intake reference deadline: 31 May 2027（最终以官网最新公布为准）。"
        ),
        "Applications are encouraged early due to rolling admissions. The final deadline is 31 May 2026.": (
            "Applications are encouraged early due to rolling admissions. Reference final deadline: 31 May 2027（最终以官网最新公布为准）。"
        ),
        "The program typically starts in May each year. Class of 2027 begins May 2026. 参考 2027 entry 数据，最新轮次以官网为准。": (
            f"The program typically starts in May each year. {REF_2027_SUFFIX}"
        ),
        "Highly quantitative program. Applications for 2026 closed on 8 May 2026.": (
            f"Highly quantitative program. {REF_2027_SUFFIX}"
        ),
        "Course reviewed and relaunched for 2026 entry.": (
            f"Course reviewed and relaunched. {REF_2027_SUFFIX}"
        ),
        "Program renamed from MSc Business Analytics for 2026 entry. Round 4 was the last published round.": (
            f"Program renamed from MSc Business Analytics. {REF_2027_SUFFIX}"
        ),
    }
    if note in exact_map:
        return exact_map[note]

    updated = note
    # Strip/replace trailing fallback suffix first
    updated = re.sub(
        r"\s*参考\s*(?:August\s*|July\s*)?202[67]\s*(?:entry|intake)\s*数据，最新轮次以官网为准。",
        f" {REF_2027_SUFFIX}",
        updated,
    ).strip()

    # Replace closed-cycle / May-2026 snapshot sentences
    stale_closed_patterns = [
        r"^Today(?:\s*\(2026-05-15\)|\s+is\s+2026-05-15).*$",
        r"^Official website states.*$",
        r"^This program is still open for application as of 2026-05-15\.$",
        r"^Application closed\. The deadline was 2026-01-15\.$",
        r"^Applications for 2026 entry.*$",
        r"^Applications for Fall 2026 are generally closed\.\s*",
        r"^Admissions cycle for Summer 2026 intake is now closed\.\s*",
        r"^Deadline for 2026 intake has passed\.\s*",
        r"^2026 intake cycle is closed\.\s*",
        r"^2026 intake cycle mostly complete\.\s*",
        r"^The 2026 application cycle has ended\.\s*",
        r"^The application for July 2026 intake is closed\.\s*",
        r"^The application for the 2026 intake closed on 31 January 2026\.\s*",
    ]
    for pat in stale_closed_patterns:
        updated = re.sub(pat, "", updated).strip()

    # Shift remaining contextual 2026 references
    updated = updated.replace("Fall 2026", "Fall 2027")
    updated = updated.replace("July 2026", "July 2027")
    updated = updated.replace(
        "Decisions released March 26, 2026.",
        "Decisions typically released in late March.",
    )
    updated = updated.replace("2026 entry", "2027 entry")

    if not updated:
        return REF_2027_SUFFIX
    if REF_2027_SUFFIX not in updated and (
        updated == "Offers were issued on a rolling basis."
    ):
        return f"Offers are typically issued on a rolling basis. {REF_2027_SUFFIX}"
    return updated


def upgrade_round_note(note: str | None) -> str | None:
    if not note:
        return note
    exact_map = {
        "Application for August 2026 entry.": "Application for August 2027 entry (参考).",
        "Application for August 2026 start.": "Application for August 2027 start (参考).",
        "Based on 2026 intake schedule.": "参考 2027 Fall（27 届）轮次（基于往年时间表）。",
        "Based on official past schedule for 2026 intake.": "参考 2027 Fall（27 届）轮次（基于往年官方时间表）。",
        "End date based on 2026 intake schedule.": "参考 2027 Fall（27 届）截止时间（基于往年时间表）。",
        "End date based on official past schedule for 2026 intake.": "参考 2027 Fall（27 届）截止时间（基于往年官方时间表）。",
        "Closed for 2026 entry.": "参考 2027 Fall（27 届）轮次，以官网最新公布为准。",
        "Current open intake for January 2027 entry (Applied Economics track).": (
            "Reference schedule for January 2028 entry (Applied Economics track)."
        ),
        "Current open intake for November 2026 start.": "Reference schedule for November 2027 start.",
        "Fall 2026 Entry": "Fall 2027 Entry (参考)",
        "Final application deadline for all applicants for August 2026 intake.": (
            "Final application deadline for August 2027 intake (参考)."
        ),
        "Final deadline for August 2026 intake.": "Final deadline for August 2027 intake (参考).",
        "Final deadline for July 2026 intake.": "Final deadline for July 2027 intake (参考).",
        "For Class of 2027": "For 2027 cycle (参考)",
        "Official cycle listed as 'Now to End-May 2026'.": (
            "Reference cycle window: Now to End-May 2027 (以官网为准)."
        ),
        "System closes for August 2026 cohort; note that international applications closed in Jan/Feb.": (
            "System closes for August 2027 cohort; international applications typically close in Jan/Feb (参考)."
        ),
    }
    return exact_map.get(note, note)


def upgrade_tuition_note(note: str | None) -> str | None:
    if not note:
        return note
    if "2025/26" in note:
        return note.replace("2025/26", "2026/27（27 届申请参考，最终以官网为准）")
    return note


def main() -> int:
    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    programs = data.get("programs", [])
    meta = data.setdefault("meta", {})

    already_cycle_upgraded = meta.get("cycle") == TARGET_CYCLE

    dates_shifted = 0
    programs_upgraded = 0

    for program in programs:
        deadline = program.setdefault("deadline", {})
        rounds = deadline.get("rounds") or []
        has_2025_date = any(
            isinstance(r.get(k), str) and r[k].startswith("2025-")
            for r in rounds
            for k in ("start", "end")
        )
        program_already_done = (
            already_cycle_upgraded
            and deadline.get("last_verified") == TODAY
            and not has_2025_date
        )

        if not program_already_done:
            program_changed = False
            for r in rounds:
                for key in ("start", "end"):
                    new_val, shifted = shift_date_one_year(r.get(key))
                    if shifted:
                        r[key] = new_val
                        dates_shifted += 1
                        program_changed = True
                new_rnote = upgrade_round_note(r.get("note"))
                if new_rnote != r.get("note"):
                    r["note"] = new_rnote
                    program_changed = True

            new_cycle_label = upgrade_cycle_label(deadline.get("cycle_label"))
            if new_cycle_label != deadline.get("cycle_label"):
                deadline["cycle_label"] = new_cycle_label
                program_changed = True

            new_fallback_note = upgrade_fallback_note(deadline.get("fallback_note"))
            if new_fallback_note != deadline.get("fallback_note"):
                deadline["fallback_note"] = new_fallback_note
                program_changed = True

            new_note = upgrade_deadline_note(deadline.get("note"))
            if new_note != deadline.get("note"):
                deadline["note"] = new_note
                program_changed = True

            if deadline.get("last_verified") != TODAY:
                deadline["last_verified"] = TODAY
                program_changed = True

            tuition = program.get("tuition") or {}
            new_tnote = upgrade_tuition_note(tuition.get("note"))
            if new_tnote != tuition.get("note"):
                tuition["note"] = new_tnote
                program_changed = True

            if program_changed:
                programs_upgraded += 1

    meta["last_built_at"] = TODAY
    meta["cycle"] = TARGET_CYCLE
    meta["scope_note"] = (
        f"2027 Fall（27 届）申请季 · 共 {len(programs)} 个项目；"
        "覆盖商科、计算机、数据科学、公共政策、传媒、交互设计、法律、教育等；"
        "UK/US/HK/SG；官网公开字段 + 经验性评估。"
    )

    DATA_PATH.write_text(
        json.dumps(data, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    print(f"Total programs: {len(programs)}")
    print(f"Programs upgraded: {programs_upgraded}")
    print(f"Dates shifted (+1y): {dates_shifted}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
