from torchvision import transforms

# Mean and Std computed from the ISIC dataset
mean = [0.7438, 0.5865, 0.5869]
std = [0.1213, 0.1378, 0.1518]

# Training Transform
train_transform = transforms.Compose([
    transforms.Resize((224, 224)),

    transforms.RandomHorizontalFlip(p=0.5),

    transforms.RandomRotation(15),

    transforms.ColorJitter(
        brightness=0.1,
        contrast=0.1,
        saturation=0.1
    ),

    transforms.ToTensor(),

    transforms.Normalize(mean, std)
])

# Testing Transform
test_transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(mean, std)
])