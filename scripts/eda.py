import os
import matplotlib.pyplot as plt

train_dir = "datasets/train_images"

classes = []
counts = []

print("=" * 50)
print("Images per Class")
print("=" * 50)

total = 0

for folder in sorted(os.listdir(train_dir)):
    folder_path = os.path.join(train_dir, folder)

    if os.path.isdir(folder_path):
        count = len([
            file for file in os.listdir(folder_path)
            if file.lower().endswith((".jpg", ".jpeg", ".png"))
        ])

        classes.append(folder)
        counts.append(count)

        total += count
        print(f"{folder:30}: {count}")

print("-" * 50)
print("Total Images:", total)

plt.figure(figsize=(12,6))
plt.bar(classes, counts)

plt.title("Training Images per Disease Class")
plt.xlabel("Disease")
plt.ylabel("Number of Images")

plt.xticks(rotation=30, ha="right")

for i, value in enumerate(counts):
    plt.text(i, value + 5, str(value), ha="center")

plt.tight_layout()
plt.show()