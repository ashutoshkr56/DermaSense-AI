## Run the application

Open three separate terminals and start the services in this order:

1. From the project root, run the backend:

   ```bat
   start_backend.bat
   ```

2. From the project root, run the frontend:

   ```bat
   start_frontend.bat
   ```

3. Start the records API:

   ```bat
   cd server
   node index.js
   ```

The backend runs on port `8000`, the frontend on port `3000`, and the records API on port `3001`.


DermaSense AI is a full-stack medical application designed for AI-powered skin lesion analysis. It uses a custom-trained EfficientNet-B0 Convolutional Neural Network (CNN) to detect and classify skin conditions, providing detailed risk assessments and explainability through Grad-CAM heatmaps.

## 🏗️ Architecture

The platform is divided into three main microservices:

1. **Frontend (React / Vite)**
   - A responsive, modern UI built with React and Tailwind CSS.
   - Allows users to upload skin images, view real-time analysis, and browse past health records.
   - Runs on port `5173`.

2. **AI Backend (Python / FastAPI)**
   - A fast, asynchronous API that handles machine learning inference.
   - Uses PyTorch to run the EfficientNet model and generates Grad-CAM heatmaps to explain the AI's focus.
   - Runs on port `8000`.

3. **Records Server (Node.js / Express)**
   - A backend service dedicated to storing and retrieving health records.
   - Connects to MongoDB Atlas and uses GridFS to store image files and PDF reports.
   - Runs on port `3001`.

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v16 or higher)
- **Python** (3.8 or higher)
- **MongoDB** (Local instance or MongoDB Atlas cluster)

### 1. Environment Setup

**Frontend (`frontend/`)**
The frontend requires a `.env` file to point to the backend services. It is preconfigured to use:
```env
VITE_API_URL=http://localhost:8000
VITE_RECORDS_API_URL=http://localhost:3001
```

**Records Server (`server/`)**
Create a `.env` file in the `server/` directory with your MongoDB connection string:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/dermasense
PORT=3001
```

### 2. Installation

Install dependencies for all three layers:

**Frontend**
```bash
cd frontend
npm install
```

**Records Server**
```bash
cd server
npm install
```

**AI Backend**
It is recommended to use a virtual environment:
```bash
python -m venv venv
venv\Scripts\activate  # On Windows
pip install -r requirements.txt
```

---

## 🧠 Model Training & Utilities

The root directory contains Python scripts for managing the machine learning pipeline:
- `train.py`: Train the CNN model from scratch.
- `train_finetune.py`: Fine-tune an existing model on a new dataset.
- `predict.py`: CLI tool for testing single-image predictions.
- `gradcam.py`: CLI tool to generate standalone Grad-CAM visualizations.

The `scripts/` folder includes various utilities (`data_loader.py`, `evaluate.py`, `transforms.py`, etc.) for managing datasets and evaluating model performance.
