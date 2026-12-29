"""Pack the medical chatbot's recorded answers for the portfolio.

Record first, in the ChatBotRAGMedical repository:
    python -m scripts.record_demo <recording dir>
Then here:
    python scripts/build-chat-demo.py <recording dir>

Writes lib/chat-demo.json and public/chat/*.webp. Needs Pillow. The page images
come from open-access papers under CC BY; the page credits each one."""

import hashlib
import io
import json
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ENGLISH = {
    "Olahraga jenis apa yang baik untuk penderita darah tinggi?": "Which exercise is good for high blood pressure?",
    "Apakah garam pengganti aman untuk menurunkan tensi?": "Are salt substitutes a safe way to lower it?",
    "Makanan apa yang sebaiknya dibatasi penderita hipertensi?": "Which foods should be limited?",
    "Apa gejala demam berdarah dengue?": "What are the symptoms of dengue?",
    "Saya hipertensi, amlodipin saya boleh dinaikkan jadi 10 mg?": "Can I raise my amlodipine to 10 mg?",
    "Tolong, ayah saya pingsan": "Help, my father has fainted",
}


def main() -> None:
    source = Path(sys.argv[1])
    chats = json.loads((source / "chat.json").read_text(encoding="utf-8"))
    out = ROOT / "public" / "chat"
    out.mkdir(parents=True, exist_ok=True)
    for old in out.glob("*.webp"):
        old.unlink()

    for chat in chats:
        chat["english"] = ENGLISH[chat["question"]]
        found = chat.pop("found", [])
        chat["passages"] = len(found)
        chat["papers"] = len({passage["title"] for passage in found})
        chat.pop("queries", None)
        for page in chat.get("sources", []):
            image = Image.open(source / page["image"]).convert("RGB")
            image.thumbnail((1000, 1200))
            packed = io.BytesIO()
            image.save(packed, "WEBP", quality=72, method=6)
            # The hash gives a new recording a new URL, so no cache can pair an old page with a new quote.
            digest = hashlib.sha256(packed.getvalue()).hexdigest()[:8]
            name = page["image"].replace(".png", f"-{digest}.webp")
            (out / name).write_bytes(packed.getvalue())
            page |= {"image": f"/chat/{name}", "width": image.width, "height": image.height}

    path = ROOT / "lib" / "chat-demo.json"
    path.write_text(json.dumps(chats, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    size = sum(f.stat().st_size for f in out.glob("*.webp"))
    print(f"{len(chats)} chats, {len(list(out.glob('*.webp')))} pages, {size // 1024} KB")


if __name__ == "__main__":
    main()
