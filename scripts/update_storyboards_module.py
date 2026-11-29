import os

p = r"C:\Users\laoum\.gemini\antigravity\scratch\cinema-storyboard-lab\src\data\storyboards.js"
with open(p, 'r', encoding='utf-8') as f:
    text = f.read()

# Replace the original export with LOOKBOOK_ITEMS
if 'export const LOOKBOOK_ITEMS =' not in text:
    new_text = text.replace('export const STORYBOARD_ITEMS = [', 'import { CINEMA_LESSONS } from "./cinemaLessons";\n\nexport const LOOKBOOK_ITEMS = [', 1)
    merge_code = """

// Combine Lookbook reference items and all 50 YouTube frame lessons
export const STORYBOARD_ITEMS = [
  ...LOOKBOOK_ITEMS,
  ...CINEMA_LESSONS
];

export { CINEMA_LESSONS };
"""
    new_text += merge_code
    with open(p, 'w', encoding='utf-8') as f:
        f.write(new_text)
    print("Updated storyboards.js successfully!")
else:
    print("Already updated.")
