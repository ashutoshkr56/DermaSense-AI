import sys
import torch
import torch.nn as nn
import torch.optim as optim
from tqdm import tqdm

from models.model import create_model
from scripts.data_loader import train_loader, test_loader

if sys.platform.startswith("win"):
    sys.stdout.reconfigure(encoding="utf-8")

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
print(f"Device: {device}")

model = create_model().to(device)
checkpoint = torch.load("best_model.pth", map_location=device)
model.load_state_dict(checkpoint["model_state_dict"])
print(f"Loaded checkpoint from epoch {checkpoint['epoch']}")
print(f"Checkpoint accuracy: {checkpoint['best_accuracy']:.2f}%")

# Adjusted class weights:
# melanoma x3 boost (was 0.5680), nevus x0.5 (was 0.6969), seborrheic keratosis x3 (was 3.2309)
class_weights = torch.tensor([
    2.1823,   # actinic keratosis
    0.6616,   # basal cell carcinoma
    2.6187,   # dermatofibroma
    1.7040,   # melanoma    (0.5680 x3)
    0.3485,   # nevus       (0.6969 x0.5)
    0.5385,   # pigmented benign keratosis
    9.6927,   # seborrheic keratosis (3.2309 x3)
    1.3745,   # squamous cell carcinoma
    1.7898,   # vascular lesion
], dtype=torch.float32).to(device)

criterion = nn.CrossEntropyLoss(weight=class_weights)
optimizer = optim.Adam(model.parameters(), lr=1e-5)
scheduler = optim.lr_scheduler.ReduceLROnPlateau(optimizer, mode="max", factor=0.5, patience=3)

EPOCHS = 15
best_accuracy = checkpoint["best_accuracy"]
best_epoch = checkpoint["epoch"]

print("\nFine-Tuning Started")
print(f"Starting from accuracy: {best_accuracy:.2f}%")
print("=" * 40)

for epoch in range(EPOCHS):
    print(f"\n--- Epoch {epoch+1}/{EPOCHS} ---")

    model.train()
    running_loss = 0.0
    correct = 0
    total = 0
    pbar = tqdm(train_loader, desc=f"Train {epoch+1}")
    for images, labels in pbar:
        images, labels = images.to(device), labels.to(device)
        optimizer.zero_grad()
        outputs = model(images)
        loss = criterion(outputs, labels)
        loss.backward()
        optimizer.step()
        running_loss += loss.item()
        _, pred = torch.max(outputs, 1)
        total += labels.size(0)
        correct += (pred == labels).sum().item()
        pbar.set_postfix({"loss": f"{loss.item():.4f}", "acc": f"{100*correct/total:.2f}%"})

    train_loss = running_loss / len(train_loader)
    train_acc = 100 * correct / total

    model.eval()
    val_loss = 0.0
    vc = 0
    vt = 0
    with torch.no_grad():
        pbar = tqdm(test_loader, desc="Val")
        for images, labels in pbar:
            images, labels = images.to(device), labels.to(device)
            outputs = model(images)
            loss = criterion(outputs, labels)
            val_loss += loss.item()
            _, pred = torch.max(outputs, 1)
            vt += labels.size(0)
            vc += (pred == labels).sum().item()
            pbar.set_postfix({"acc": f"{100*vc/vt:.2f}%"})

    val_loss /= len(test_loader)
    val_acc = 100 * vc / vt
    scheduler.step(val_acc)
    lr = optimizer.param_groups[0]["lr"]

    print(f"Train Loss: {train_loss:.4f} | Train Acc: {train_acc:.2f}%")
    print(f"Val   Loss: {val_loss:.4f} | Val   Acc: {val_acc:.2f}%")
    print(f"Best Acc: {best_accuracy:.2f}% | LR: {lr:.2e}")

    if val_acc > best_accuracy:
        print(f"Improved {best_accuracy:.2f}% -> {val_acc:.2f}%")
        best_accuracy = val_acc
        best_epoch = checkpoint["epoch"] + epoch + 1
        torch.save({
            "epoch": best_epoch,
            "model_state_dict": model.state_dict(),
            "optimizer_state_dict": optimizer.state_dict(),
            "best_accuracy": best_accuracy,
        }, "best_model_finetuned.pth")
        print("Saved best_model_finetuned.pth")
    else:
        print("No improvement this epoch.")

print(f"\nFine-Tuning Done. Best: {best_accuracy:.2f}% at epoch {best_epoch}")
