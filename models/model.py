import torch.nn as nn
from torchvision.models import efficientnet_b0, EfficientNet_B0_Weights


def create_model():

    # Load pretrained EfficientNet-B0
    model = efficientnet_b0(
        weights=EfficientNet_B0_Weights.DEFAULT
    )

    # Number of input features to classifier
    in_features = model.classifier[1].in_features

    # Replace classifier for 9 diseases
    model.classifier[1] = nn.Linear(
        in_features,
        9
    )

    return model