#!/usr/bin/env python3
"""Refresh the public CurseForge snapshot; never publish the API key."""

import datetime
import json
import os
import urllib.request
from pathlib import Path

PUBLIC = Path(__file__).resolve().parent.parent / "public"
MOD_IDS = (1807801, 1877518, 1830195, 1822568)
ENDPOINT = "https://api.curseforge.com/v1/mods"


def fetch_mods(key):
    request = urllib.request.Request(
        ENDPOINT,
        data=json.dumps({"modIds": MOD_IDS}).encode(),
        headers={
            "x-api-key": key,
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
        method="POST",
    )
    with urllib.request.urlopen(request, timeout=25) as response:
        return json.load(response)["data"]


def create_snapshot(data):
    mods = {}
    for mod in data:
        if mod["id"] not in MOD_IDS:
            continue
        entry = {
            "downloads": int(mod["downloadCount"]),
            "updated": mod["dateModified"][:10],
        }
        # Preserve the original animated Reliquified Goety icon.
        logo = (mod.get("logo") or {}).get("url")
        if logo and logo.startswith("https://media.forgecdn.net/") and mod["id"] != 1807801:
            entry["icon"] = logo
        mods[str(mod["id"])] = entry

    if set(mods) != set(map(str, MOD_IDS)):
        raise ValueError("Incomplete API response")
    for entry in mods.values():
        if entry["downloads"] < 0:
            raise ValueError("Invalid download count")
        datetime.date.fromisoformat(entry["updated"])

    return {
        "source": "api",
        "asOf": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "mods": mods,
    }


def write_snapshot(snapshot):
    temporary = PUBLIC / "stats.json.tmp"
    temporary.write_text(json.dumps(snapshot, indent=4) + "\n", encoding="utf-8")
    temporary.replace(PUBLIC / "stats.json")


def main():
    key = os.environ.get("CURSEFORGE_API_KEY")
    if not key:
        raise SystemExit("Set CURSEFORGE_API_KEY in the server environment.")
    try:
        write_snapshot(create_snapshot(fetch_mods(key)))
    except (OSError, ValueError, KeyError, TypeError) as error:
        # Avoid printing response bodies or request headers containing secrets.
        status = getattr(error, "code", None)
        message = f"HTTP {status}" if status is not None else type(error).__name__
        raise SystemExit(f"CurseForge refresh failed ({message}); bundled snapshot retained.")
    print("Updated public/stats.json")


if __name__ == "__main__":
    main()
