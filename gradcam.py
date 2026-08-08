import sys
import torch
import numpy as np
import cv2
import matplotlib.pyplot as plt

from PIL import Image
from torchvision import transforms

from models.model import create_model
from scripts.transforms import mean, std

from pytorch_grad_cam import GradCAM
from pytorch_grad_cam.utils.image import show_cam_on_image

# Set stdout encoding to UTF-8 on Windows to avoid UnicodeEncodeError when printing emojis
if sys.platform.startswith("win"):
    sys.stdout.reconfigure(encoding="utf-8")

# ---------------------------------
# Device
# ---------------------------------
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# ---------------------------------
# Load Model
# ---------------------------------
model = create_model().to(device)

checkpoint = torch.load(
    "best_model.pth",
    map_location=device
)

model.load_state_dict(checkpoint["model_state_dict"])

model.eval()

print("✅ Model Loaded")

# ---------------------------------
# Class Names
# ---------------------------------
class_names = [
    "Actinic Keratosis",
    "Basal Cell Carcinoma",
    "Dermatofibroma",
    "Melanoma",
    "Nevus",
    "Pigmented Benign Keratosis",
    "Seborrheic Keratosis",
    "Squamous Cell Carcinoma",
    "Vascular Lesion"
]

# ---------------------------------
# Image Transform
# ---------------------------------
transform = transforms.Compose([
    transforms.Resize((224,224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=mean,
        std=std
    )
])

# ---------------------------------
# Load Image
# ---------------------------------
image_path = input("Enter image path: ")

image = Image.open(image_path).convert("RGB")

rgb_img = np.array(image.resize((224,224))) / 255.0

input_tensor = transform(image).unsqueeze(0).to(device)

# ---------------------------------
# Prediction
# ---------------------------------
with torch.no_grad():

    output = model(input_tensor)

    probabilities = torch.softmax(output, dim=1)

    confidence, predicted = torch.max(probabilities,1)

print("\nPrediction :", class_names[predicted.item()])
print("Confidence :", f"{confidence.item()*100:.2f}%")

# ---------------------------------
# Grad-CAM
# ---------------------------------
target_layers = [model.features[-1]]

cam = GradCAM(
    model=model,
    target_layers=target_layers
)

grayscale_cam = cam(input_tensor=input_tensor)[0]

visualization = show_cam_on_image(
    rgb_img,
    grayscale_cam,
    use_rgb=True
)

# ---------------------------------
# Save Result
# ---------------------------------
cv2.imwrite(
    "gradcam_output.png",
    cv2.cvtColor(visualization, cv2.COLOR_RGB2BGR)
)

print("\n✅ Grad-CAM saved as gradcam_output.png")

# ---------------------------------
# Show
# ---------------------------------
plt.figure(figsize=(10,5))

plt.subplot(1,2,1)
plt.imshow(rgb_img)
plt.title("Original Image")
plt.axis("off")

plt.subplot(1,2,2)
plt.imshow(visualization)
plt.title("Grad-CAM")
plt.axis("off")

plt.tight_layout()
plt.show()