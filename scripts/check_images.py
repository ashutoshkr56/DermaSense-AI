import os
import sys
from PIL import Image

# Set stdout encoding to UTF-8 on Windows to avoid UnicodeEncodeError when printing emojis
if sys.platform.startswith("win"):
    sys.stdout.reconfigure(encoding="utf-8")

train_dir = "datasets/train_images"

corrupted = []
total_images = 0

print("=" * 60)
print("Checking Images...")
print("=" * 60)

for disease in sorted(os.listdir(train_dir)):

    disease_path = os.path.join(train_dir, disease)

    if not os.path.isdir(disease_path):
        continue

    for image_name in os.listdir(disease_path):

        image_path = os.path.join(disease_path, image_name)

        total_images += 1

        try:
            img = Image.open(image_path)
            img.verify()

        except Exception:
            corrupted.append(image_path)

print("\nTotal Images Checked :", total_images)
print("Corrupted Images     :", len(corrupted))

if len(corrupted) == 0:
    print("\n✅ No corrupted images found.")
else:
    print("\nCorrupted Images:")
    for img in corrupted:
        print(img)