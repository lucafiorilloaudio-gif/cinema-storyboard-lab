import os
import sys

pdf_path = r"C:\Users\laoum\Desktop\DaMA_Chroma_Source_for_Antigravity\DaMA_Chroma_Source_for_Antigravity\Guida_DaMA_Chroma_v1.0.pdf"

print("PDF exists:", os.path.exists(pdf_path))
try:
    import pypdf
    reader = pypdf.PdfReader(pdf_path)
    print("Num pages:", len(reader.pages))
    full_text = "\n--- PAGE ---\n".join([p.extract_text() or "" for p in reader.pages])
    with open(r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\scripts\dama_guide_extracted.txt", "w", encoding="utf-8") as f:
        f.write(full_text)
    print("Extracted text saved. First 1500 chars:")
    print(full_text[:1500])
except Exception as e:
    print("PDF extract error:", e)
