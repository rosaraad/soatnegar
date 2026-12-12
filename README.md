# 🎧 SoatNegar – Audio Signal Analysis Dashboard

SoatNegar is a web-based application for audio signal analysis and feature extraction across time, frequency, and time-frequency domains.

Built with Flask and Python, it provides an interactive dashboard for visualizing audio features and their statistical summaries.

## 🌐 Live Demo

[SoatNegar – Audio Analysis](https://soatnegar.onrender.com/)

## ✨ Features

- Audio upload and preview before analysis.
- Support for WAV, MP3, M4A, FLAC, OGG, and AAC formats.
- Extraction of time-domain, frequency-domain, and time-frequency features.
- Interactive charts and statistical summaries.
- Persian and English language support.
- Responsive interface for desktop, tablet, and mobile.
- Locally hosted Plotly.js and Vazirmatn font.
- Temporary audio file storage.

## 📁 Project Structure

```text
soatnegar-audio-analysis/
│
├── app.py
├── audio_features.py
├── requirements.txt
├── README.md
│
├── templates/
│   └── index.html
│
├── static/
│   ├── css/
│   │   └── style.css
│   ├── fonts/
│   │   └── Vazirmatn[wght].woff2
│   ├── images/
│   │   └── brand-icon.png
│   └── js/
│       ├── plotly-2.35.2.min.js
│       └── script.js
│
└── uploads/
```

## 📊 Extracted Audio Features

### 1. Time-Domain Features

Features describing the amplitude, energy, and temporal characteristics of the audio signal.

| Feature | Description |
|---|---|
| RMS (Root Mean Square) | Short-term signal energy. |
| Zero Crossing Rate (ZCR) | Frequency of signal zero crossings. |
| Temporal Energy Centroid | Center of energy distribution over time. |
| Peak Amplitude | Maximum absolute signal amplitude. |
| Crest Factor | Ratio of peak amplitude to RMS amplitude. |
| Amplitude Envelope | Instantaneous amplitude variations using the Hilbert transform. |

### 2. Frequency-Domain Features

Features describing the distribution and shape of the signal's frequency spectrum.

| Feature | Description |
|---|---|
| Spectral Centroid | Center of gravity of the frequency spectrum. |
| Spectral Bandwidth | Spread of frequencies around the spectral centroid. |
| Spectral Contrast | Difference between spectral peaks and valleys across frequency bands. |
| Spectral Rolloff | Frequency below which a specified proportion of spectral energy is concentrated. |
| Spectral Flatness | Measures how noise-like or tone-like a spectrum is. |

### 3. Time-Frequency Features

**Mel-Frequency Cepstral Coefficients (MFCCs)** represent the spectral characteristics of audio signals over consecutive time frames.

The extracted coefficients are visualized using a heatmap to show how spectral patterns change over time.

## 📈 Dashboard Output

The dashboard displays:

- Audio metadata: duration, sample rate, number of samples, and channels.
- Statistical summaries: mean, minimum, maximum, and standard deviation.
- Time-domain and frequency-domain visualizations.
- Amplitude envelope visualization.
- MFCC heatmap.

## 🛠️ Technologies Used

- Python
- Flask
- Librosa
- NumPy
- SciPy
- Plotly.js
- HTML5, CSS3, JavaScript
- Jinja2
- Gunicorn

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/rosaraad/soatnegar-audio-analysis.git
cd soatnegar-audio-analysis
```

### 2. Create and Activate a Virtual Environment

```bash
python3 -m venv .venv
source .venv/bin/activate
```

For Windows:

```bash
.venv\Scripts\activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

## 🚀 Run Locally

```bash
python3 app.py
```

Open your browser at:

```text
http://127.0.0.1:5000
```

## 🌐 Deployment

Deployed as a Python Web Service on [Render](https://render.com/).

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

[GitHub](https://github.com/rosaraad)