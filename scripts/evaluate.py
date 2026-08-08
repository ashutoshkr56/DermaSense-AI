import os
import sys
import torch
import matplotlib.pyplot as plt

# Set stdout encoding to UTF-8 on Windows to avoid UnicodeEncodeError when printing emojis
if sys.platform.startswith("win"):
    sys.stdout.reconfigure(encoding="utf-8")

from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    ConfusionMatrixDisplay,
)

# ==========================================================
# Add Project Root to Python Path
# ==========================================================
PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
sys.path.append(PROJECT_ROOT)

# ==========================================================
# Import Model and DataLoader
# ==========================================================
from models.model import create_model
from scripts.data_loader import test_loader

# ==========================================================
# Device
# ==========================================================
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

print("=" * 60)
print(f"Device : {device}")
print("=" * 60)

# ==========================================================
# Load Model
# ==========================================================
model = create_model().to(device)

checkpoint = torch.load(
    os.path.join(PROJECT_ROOT, "best_model.pth"),
    map_location=device
)

model.load_state_dict(checkpoint["model_state_dict"])

model.eval()

print("\n✅ Best model loaded successfully!")

print(f"Best Validation Accuracy : {checkpoint['best_accuracy']:.2f}%")
print(f"Saved Epoch              : {checkpoint['epoch']}")

# ==========================================================
# Class Names
# ==========================================================
class_names = test_loader.dataset.classes

# ==========================================================
# Evaluation
# ==========================================================
all_labels = []
all_predictions = []

with torch.no_grad():

    for images, labels in test_loader:

        images = images.to(device)
        labels = labels.to(device)

        outputs = model(images)

        _, predicted = torch.max(outputs, 1)

        all_labels.extend(labels.cpu().numpy())
        all_predictions.extend(predicted.cpu().numpy())

# ==========================================================
# Accuracy
# ==========================================================
accuracy = accuracy_score(all_labels, all_predictions)

print("\n" + "=" * 60)
print(f"Overall Test Accuracy : {accuracy*100:.2f}%")
print("=" * 60)

# ==========================================================
# Classification Report
# ==========================================================
print("\nClassification Report\n")

print(
    classification_report(
        all_labels,
        all_predictions,
        target_names=class_names,
        digits=4
    )
)

# ==========================================================
# Confusion Matrix
# ==========================================================
cm = confusion_matrix(all_labels, all_predictions)

fig, ax = plt.subplots(figsize=(12, 10))

disp = ConfusionMatrixDisplay(
    confusion_matrix=cm,
    display_labels=class_names
)

disp.plot(
    cmap="Blues",
    xticks_rotation=45,
    ax=ax
)

plt.title("Confusion Matrix")

plt.tight_layout()

save_path = os.path.join(PROJECT_ROOT, "confusion_matrix.png")

plt.savefig(save_path, dpi=300)

plt.show()

print(f"\n✅ Confusion Matrix saved to:\n{save_path}")