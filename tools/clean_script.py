#!/usr/bin/env python3
"""
Clean a working copy of the script for forced alignment without altering spoken words.
Privacy rule: never print script text to stdout/stderr.
"""
import json
import re
import sys


def clean_markdown_escapes(text: str) -> str:
    # Unescape markdown backslash escapes like \! \- \.
    text = re.sub(r"\\([!?.—\-*'\"()\[\]])", r"\1", text)
    # Remove markdown bold/italic markers only
    text = text.replace("**", "").replace("__", "")
    # Collapse whitespace
    text = re.sub(r"\s+", " ", text).strip()
    return text


def main():
    if len(sys.argv) < 4:
        print("Usage: clean_script.py <script_md> <out_clean_txt> <out_lines_json>", file=sys.stderr)
        sys.exit(2)

    src_path, out_txt, out_json = sys.argv[1], sys.argv[2], sys.argv[3]
    with open(src_path, "r", encoding="utf-8") as f:
        raw_lines = f.read().splitlines()

    lines = []
    clean_lines = []
    spoken_idx = 0
    for idx, raw in enumerate(raw_lines, start=1):
        stripped = raw.strip()
        if not stripped:
            continue
        # Skip markdown headings or horizontal rules if present
        if stripped.startswith("#") or re.match(r"^[-*_]{3,}$", stripped):
            continue
        cleaned = clean_markdown_escapes(stripped)
        if not cleaned:
            continue
        spoken_idx += 1
        words = [w for w in re.split(r"\s+", cleaned) if w]
        lines.append({
            "line_no": spoken_idx,
            "source_line_no": idx,
            "text": cleaned,
            "word_count": len(words),
        })
        clean_lines.append(cleaned)

    with open(out_txt, "w", encoding="utf-8") as f:
        f.write("\n".join(clean_lines) + "\n")

    payload = {
        "schema": "bangla-anim.script_lines.v1",
        "line_count": len(lines),
        "total_words": sum(x["word_count"] for x in lines),
        "lines": lines,
    }
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)

    print(f"clean_script: lines={len(lines)} total_words={payload['total_words']}")


if __name__ == "__main__":
    main()
