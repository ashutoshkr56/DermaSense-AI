from torchvision import datasets
from sklearn.utils.class_weight import compute_class_weight
import numpy as np
import torch

train_dir = "datasets/train_images"

dataset = datasets.ImageFolder(train_dir)

labels = [label for _, label in dataset.samples]

weights = compute_class_weight(
    class_weight="balanced",
    classes=np.unique(labels),
    y=labels
)

weights = torch.tensor(weights, dtype=torch.float32)

print("="*60)
print("Class Weights")
print("="*60)

for class_name, weight in zip(dataset.classes, weights):
    print(f"{class_name:30} : {weight:.4f}")

print("\nTensor to use in training:\n")
print(weights)