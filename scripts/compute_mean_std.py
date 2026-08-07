import os
import torch
from torchvision import datasets, transforms
from torch.utils.data import DataLoader

train_dir = "datasets/train_images"

transform = transforms.Compose([
    transforms.Resize((224,224)),
    transforms.ToTensor()
])

dataset = datasets.ImageFolder(train_dir, transform=transform)

loader = DataLoader(
    dataset,
    batch_size=32,
    shuffle=False,
    num_workers=0
)

mean = torch.zeros(3)
std = torch.zeros(3)

print("Computing Mean and Standard Deviation...\n")

for images, _ in loader:

    # images shape:
    # [batch_size, channels, height, width]

    mean += images.mean(dim=[0,2,3])
    std += images.std(dim=[0,2,3])

mean /= len(loader)
std /= len(loader)

print("Mean :", mean)
print("Std  :", std)