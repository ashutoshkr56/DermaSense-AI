from torchvision import transforms

# Mean and Std computed from the ISIC dataset
mean = [0.7438, 0.5865, 0.5869]
std = [0.1213, 0.1378, 0.1518]

# Training Transform — stronger augmentation for better generalization
train_transform = transforms.Compose([
    transforms.Resize((224, 224)),

    # Geometric augmentations (skin lesions have no canonical orientation)
    transforms.RandomHorizontalFlip(p=0.5),
    transforms.RandomVerticalFlip(p=0.3),
    transforms.RandomRotation(30),

    # Color/texture augmentations
    transforms.ColorJitter(
        brightness=0.2,
        contrast=0.2,
        saturation=0.3,
        hue=0.05
    ),
    transforms.RandomGrayscale(p=0.1),

    transforms.ToTensor(),

    transforms.Normalize(mean, std)
])

# Testing Transform — no augmentation
test_transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(mean, std)
])