import os
from PIL import Image

train_dir = "datasets/train_images"

widths = []
heights = []

print("=" * 60)
print("Analyzing Image Dimensions")
print("=" * 60)

for disease in sorted(os.listdir(train_dir)):

    disease_path = os.path.join(train_dir, disease)

    if not os.path.isdir(disease_path):
        continue

    for image_name in os.listdir(disease_path):

        image_path = os.path.join(disease_path, image_name)

        try:
            img = Image.open(image_path)
            width, height = img.size

            widths.append(width)
            heights.append(height)

        except Exception:
            pass

print(f"Total Images: {len(widths)}")

print("\nWidth Statistics")
print(f"Minimum Width : {min(widths)}")
print(f"Maximum Width : {max(widths)}")
print(f"Average Width : {sum(widths)/len(widths):.2f}")

print("\nHeight Statistics")
print(f"Minimum Height : {min(heights)}")
print(f"Maximum Height : {max(heights)}")
print(f"Average Height : {sum(heights)/len(heights):.2f}")