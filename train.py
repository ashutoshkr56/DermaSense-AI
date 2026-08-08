import sys
import torch
import torch.nn as nn
import torch.optim as optim
from tqdm import tqdm

from models.model import create_model
from scripts.data_loader import train_loader, test_loader

# Set stdout encoding to UTF-8 on Windows to avoid UnicodeEncodeError when printing emojis
if sys.platform.startswith("win"):
    sys.stdout.reconfigure(encoding="utf-8")

# Device
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
print(f"Device: {device}")

# Model
model = create_model().to(device)

# Class Weights
class_weights = torch.tensor([
    2.1823,
    0.6616,
    2.6187,
    0.5680,
    0.6969,
    0.5385,
    3.2309,
    1.3745,
    1.7898
], dtype=torch.float32).to(device)

# Loss
criterion = nn.CrossEntropyLoss(weight=class_weights)

# Optimizer
optimizer = optim.Adam(model.parameters(), lr=0.0001)

# Epochs
EPOCHS = 25

# Best Model Tracking
best_accuracy = 0.0
best_epoch = 0

print("\n========================")
print("Training Started")
print("========================")

for epoch in range(EPOCHS):

    print(f"\n========== Epoch {epoch+1}/{EPOCHS} ==========")

    ##############################
    # TRAINING
    ##############################
    model.train()

    running_loss = 0.0
    correct = 0
    total = 0

    progress_bar = tqdm(train_loader, desc=f"Training Epoch {epoch+1}")

    for images, labels in progress_bar:

        images = images.to(device)
        labels = labels.to(device)

        optimizer.zero_grad()

        outputs = model(images)

        loss = criterion(outputs, labels)

        loss.backward()

        optimizer.step()

        running_loss += loss.item()

        _, predicted = torch.max(outputs, 1)

        total += labels.size(0)
        correct += (predicted == labels).sum().item()

        progress_bar.set_postfix(
            loss=f"{loss.item():.4f}",
            acc=f"{100*correct/total:.2f}%"
        )

    train_loss = running_loss / len(train_loader)
    train_accuracy = 100 * correct / total

    ##############################
    # VALIDATION
    ##############################
    model.eval()

    val_loss = 0.0
    val_correct = 0
    val_total = 0

    with torch.no_grad():

        progress_bar = tqdm(test_loader, desc="Validation")

        for images, labels in progress_bar:

            images = images.to(device)
            labels = labels.to(device)

            outputs = model(images)

            loss = criterion(outputs, labels)

            val_loss += loss.item()

            _, predicted = torch.max(outputs, 1)

            val_total += labels.size(0)
            val_correct += (predicted == labels).sum().item()

            progress_bar.set_postfix(
                acc=f"{100*val_correct/val_total:.2f}%"
            )

    validation_loss = val_loss / len(test_loader)
    val_accuracy = 100 * val_correct / val_total

    ##############################
    # RESULTS
    ##############################
    print("\n----------------------------------------")
    print(f"Epoch                : {epoch+1}/{EPOCHS}")
    print(f"Train Loss           : {train_loss:.4f}")
    print(f"Train Accuracy       : {train_accuracy:.2f}%")
    print(f"Validation Loss      : {validation_loss:.4f}")
    print(f"Validation Accuracy  : {val_accuracy:.2f}%")
    print(f"Best Accuracy        : {best_accuracy:.2f}%")
    print("----------------------------------------")

    ##############################
    # SAVE BEST MODEL
    ##############################
    if val_accuracy > best_accuracy:

        print(f"\nValidation Improved ({best_accuracy:.2f}% → {val_accuracy:.2f}%)")

        best_accuracy = val_accuracy
        best_epoch = epoch + 1

        torch.save({
            "epoch": best_epoch,
            "model_state_dict": model.state_dict(),
            "optimizer_state_dict": optimizer.state_dict(),
            "best_accuracy": best_accuracy,
        }, "best_model.pth")

        print("✅ Best model saved.")

    else:
        print("❌ Validation did not improve.")

print("\n========================")
print("Training Finished")
print("========================")
print(f"Best Validation Accuracy : {best_accuracy:.2f}%")
print(f"Best Epoch               : {best_epoch}")