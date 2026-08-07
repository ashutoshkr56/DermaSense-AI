import sys
import os

# Add project root to Python path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from models.model import create_model

model = create_model()

print(model)

print("\nNumber of Output Classes:")
print(model.classifier[1].out_features)