#!/usr/bin/env python3
"""Generate web/data/study.json for parking-minimum-shadow-housing-cost."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "parking-min-v1",
  "types": [
    {
      "id": "surface",
      "label": "Surface asphalt lot",
      "cost": 8000,
      "note": "Uses 30 m² land"
    },
    {
      "id": "podium",
      "label": "Above-ground garage",
      "cost": 32000,
      "note": "Steel/concrete deck"
    },
    {
      "id": "under1",
      "label": "1–2 level underground",
      "cost": 58000,
      "note": "Excavation + sump + HVAC"
    },
    {
      "id": "under3",
      "label": "Deep 3-level basement",
      "cost": 85000,
      "note": "Water table & shoring"
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
