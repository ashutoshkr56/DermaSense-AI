import os
import sys
from torchvision import datasets
from torch.utils.data import DataLoader

# Add project root to Python path to allow running this script directly
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from scripts.transforms import train_transform, test_transform

# Dataset Paths
train_dir = "datasets/train_images"
test_dir = "datasets/test_images"

# Load Dataset
train_dataset = datasets.ImageFolder(
    root=train_dir,
    transform=train_transform
)

test_dataset = datasets.ImageFolder(
    root=test_dir,
    transform=test_transform
)

# Data Loaders
train_loader = DataLoader(
    train_dataset,
    batch_size=32,
    shuffle=True,
    num_workers=0
)

test_loader = DataLoader(
    test_dataset,
    batch_size=32,
    shuffle=False,
    num_workers=0
)

if __name__ == "__main__":

    print("="*60)
    print("Dataset Loaded Successfully")
    print("="*60)

    print("\nClasses:")
    print(train_dataset.classes)

    print("\nTraining Images :", len(train_dataset))
    print("Testing Images  :", len(test_dataset))

    images, labels = next(iter(train_loader))

    print("\nImage Batch Shape :", images.shape)
    print("Label Batch Shape :", labels.shape)