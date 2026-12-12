# 🎧 SoatNegar – Audio Signal Analysis Dashboard

SoatNegar is a web-based application for analyzing audio signals and extracting meaningful time-domain, frequency-domain, and time-frequency features.

The application uses Flask as its backend and Python audio processing libraries to analyze uploaded audio files. It provides an interactive dashboard for visualizing extracted features through statistical summaries and interactive charts.

## 🌐 Live Demo

You can try the deployed web application here:

🔗 [SoatNegar – Audio Analysis](https://soatnegar.onrender.com/)

## ✨ Features

- Upload and analyze audio files in multiple formats (WAV, MP3, M4A, FLAC, OGG, AAC).
- Interactive dashboard with statistical summaries and data visualizations.
- Bilingual user interface with Persian and English language support.
- Fully responsive design for desktop, tablet, and mobile screens.
- Temporary audio file storage with automatic cleanup after analysis.

## 📁 Project Structure

```text
soatnegar-audio-analysis/
│
├── app.py
├── audio_features.py
├── requirements.txt
├── .gitignore
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
├── uploads/
│
└── README.md
```

The `uploads/` directory is created automatically when the application starts and is used for temporary audio file storage.

## 🛠️ Technologies Used

- Python
- Flask
- Librosa
- NumPy
- SciPy
- Plotly.js
- HTML5
- CSS3
- JavaScript
- Jinja2
- Gunicorn

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/rosaraad/soatnegar-audio-analysis.git
cd soatnegar-audio-analysis
```

### 2. Create a Virtual Environment

```bash
python3 -m venv .venv
```

### 3. Activate the Virtual Environment

**macOS / Linux:**

```bash
source .venv/bin/activate
```

**Windows:**

```bash
.venv\Scripts\activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

## 🚀 Running the Application

Start the Flask development server:

```bash
python3 app.py
```

Open your browser and navigate to:

```text
http://127.0.0.1:5000
```

## 📊 Audio Analysis Features

The application extracts features from three main domains:

### 1. Time-Domain Analysis

Time-domain features describe how the amplitude of an audio signal changes over time.

| Feature | Description |
|---|---|
| RMS | Measures the short-term average energy of the signal. |
| Zero Crossing Rate | Measures how frequently the signal crosses the zero-amplitude axis. |
| Temporal Energy Centroid | Represents the center of energy distribution along the time axis. |
| Amplitude Envelope | Describes changes in the signal's amplitude over time. |

### 2. Frequency-Domain Analysis

Frequency-domain features describe the distribution and characteristics of frequency components in an audio signal.

| Feature | Description |
|---|---|
| Spectral Centroid | Represents the center of gravity of the frequency spectrum. |
| Spectral Bandwidth | Measures the spread of frequencies around the spectral centroid. |
| Spectral Contrast | Describes the difference between spectral peaks and valleys across frequency bands. |

### 3. Time-Frequency Analysis

The application uses Mel-Frequency Cepstral Coefficients (MFCCs) to represent the spectral characteristics of audio signals over consecutive time frames.

The extracted MFCC coefficients are visualized using a heatmap, allowing users to explore how spectral patterns change over time.

## 📈 Output

After uploading an audio file, SoatNegar displays:

- Audio metadata, including duration, sample rate, and number of samples.
- Statistical summaries of extracted audio features.
- Time-domain visualization charts.
- Frequency-domain visualization charts.
- An MFCC heatmap showing spectral feature variations over time.

## 🌐 Deployment

The application is deployed as a Python Web Service on [Render](https://render.com/).

**Build Command:**

```bash
pip install -r requirements.txt
```

**Start Command:**

```bash
gunicorn app:app
```

## 👩‍💻 Author

**Rosa Raad**

SoatNegar is independently designed and developed by Rosa Raad, including its backend implementation, audio signal processing, feature extraction, interactive visualizations, and responsive frontend.

[GitHub](https://github.com/rosaraad)