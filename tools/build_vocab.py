"""Build data/stageN.js from 'Stage N student.pdf' + tools/glossary*.py.

Usage (from the repository root):
    python3 tools/build_vocab.py 3 "Stage 3 student.pdf"
    python3 tools/build_vocab.py 4 "Stage 4 student.pdf"
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(__file__))
from parse_pdf import parse  # noqa: E402

# Small corrections of typos / layout problems in the source text, per stage.
FIXES = {
    "3": {
        "If the food in shops free?": "Is the food in shops free?",
        "leaning English": "learning English",
        "ther earen’t": "there aren’t",
    },
    "4": {
        "anybig": "any big",
    },
}

# Answers that the PDF layout mixes up between neighbouring rows, per stage.
OVERRIDE = {
    "3": {
        "Do you have your own car?": ["Yes, I have my own car.", "No, I don’t have my own car."],
        "Does he have his own car?": ["Yes, he has his own car.", "No, he doesn’t have his own car."],
        "Is it easy to make a good decision in a short time?": [
            "Yes, it’s easy to make a good decision in a short time.",
            "No, it isn’t easy to make a good decision in a short time, but it’s hard."],
        "Can children always make their own decisions?": [
            "No, children can’t always make their own decisions, but their parents make decisions for them."],
    },
    "4": {
        "Do you keep old letters from friends or do you throw them away?": ["I keep old letters from my friends."],
        "Have you kept any things from when you were a kid?": [
            "Yes, I’ve kept some things from when I was a kid.",
            "No, I haven’t kept any things from when I was a kid."],
        "Do you keep in mind everything people say to you?": ["No, I don’t keep in mind everything people say to me."],
        "Should students try to keep in mind everything their teacher tells them?": [
            "Yes, students should try to keep in mind everything their teacher tells them."],
        "Who should provide for people when they’re old?": ["When people are old, their children should provide for them."],
        "Do people in a relationship sometimes provide for each other?": [
            "Yes, people in a relationship sometimes provide for each other."],
    },
}


def split_head(h):
    """'this time [ðɪs taɪm]' -> ('this time', 'ðɪs taɪm'); '[special needs]' -> ('special needs', '')."""
    m = re.match(r"^\[([A-Za-z ]+)\]$", h)
    if m:
        return m.group(1), ""
    m = re.match(r"^(.*?)\s*\[([^\]]*)\]?\s*$", h)
    if m and m.group(1):
        return m.group(1).strip(), m.group(2).strip()
    m = re.match(r"^([A-Za-z ,’']+?)\s+([ˈˌ].*?)\]?$", h)  # bracket missing in the book
    if m:
        return m.group(1).strip(), m.group(2).strip()
    return h, ""


def main(stage, pdf_path):
    G = __import__("glossary" if stage == "3" else "glossary" + stage).G
    fixes, override = FIXES.get(stage, {}), OVERRIDE.get(stage, {})

    def fix(s):
        for a, b in fixes.items():
            s = s.replace(a, b)
        return s

    groups = parse(pdf_path, stage)
    missing = []
    units = []
    for g in groups:
        heads = []
        for h in g["words"]:
            # IPA that continues on the next line of the heading
            if "[" not in h and h.endswith("]") and h[:1] in "ˈˌ" and heads:
                heads[-1] = (heads[-1][0], heads[-1][1] + " " + h.rstrip("]"))
                continue
            heads.append(split_head(h))
        words = []
        for w, ipa in heads:
            if w not in G:
                missing.append(w)
                continue
            pos, expl, lv = G[w]
            item = {"word": w, "pos": pos, "explanation": expl, "translation": lv}
            if ipa:
                item["ipa"] = "[" + ipa.replace(" / ", " ") + "]"
            words.append(item)
        qa = []
        notes = []
        for n in g["notes"]:
            n = fix(n)
            if n in override:  # a question whose answer the parser could not place
                qa.append({"q": n, "a": override[n], "page": g["page"]})
            else:
                notes.append(n)
        for p in g["qa"]:
            q = fix(p["q"])
            a = [fix(x) for x in p["a"]]
            a = override.get(q, a)
            qa.append({"q": q, "a": a, "page": p["page"]})
        units.append({
            "id": "g%d" % len(units),
            "title": " · ".join(x["word"] for x in words),
            "page": g["page"],
            "words": words,
            "notes": notes,
            "tables": g["tables"],
            "qa": qa,
        })
    if missing:
        print("Missing glossary entries:", missing)
    src = os.path.basename(pdf_path)
    data = {"stage": stage, "source": "Stage %s student.pdf" % stage, "groups": units}
    out_path = "data/stage%s.js" % stage
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("/* Automātiski ģenerēts no \"%s\" ar tools/build_vocab.py.\n" % src)
        f.write(" * Skaidrojumi un tulkojumi: tools/glossary*.py. Nelabo šo failu ar roku – labo avotus un palaid skriptu vēlreiz. */\n")
        f.write("window.STAGES = window.STAGES || {};\nwindow.STAGES[%s] = " % json.dumps(stage))
        json.dump(data, f, ensure_ascii=False, indent=1)
        f.write(";\n")
    print(len(units), "groups,", sum(len(u["qa"]) for u in units), "Q/A pairs,",
          sum(len(u["words"]) for u in units), "words ->", out_path)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
