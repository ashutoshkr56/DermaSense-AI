import os
import random
import matplotlib.pyplot as plt
from PIL import Image

train_dir = "datasets/train_images"

classes = sorted(os.listdir(train_dir))

plt.figure(figsize=(15, 10))

for i, disease in enumerate(classes):

    disease_path = os.path.join(train_dir, disease)

    images = [
        img for img in os.listdir(disease_path)
        if img.lower().endswith((".jpg", ".jpeg", ".png"))
    ]

    image_name = random.choice(images)

    image_path = os.path.join(disease_path, image_name)

    img = Image.open(image_path)

    plt.subplot(3, 3, i + 1)
    plt.imshow(img)
    plt.title(disease)
    plt.axis("off")

plt.tight_layout()
plt.show()