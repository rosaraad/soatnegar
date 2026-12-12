
import numpy as np
import librosa
from scipy.signal import hilbert

def analyze_audio(file_path, n_mfcc=13):
    """Extract interpretable time, frequency, and time-frequency features."""
    y, sr = librosa.load(file_path, sr=None, mono=True)
    if y.size == 0:
        raise ValueError("فایل صوتی خالی است یا قابل خواندن نیست.")

    duration = librosa.get_duration(y=y, sr=sr)
    frame_length = 2048
    hop_length = 512

    # Time-domain features
    rms = librosa.feature.rms(y=y, frame_length=frame_length, hop_length=hop_length)[0]
    zcr = librosa.feature.zero_crossing_rate(y, frame_length=frame_length, hop_length=hop_length)[0]
    times = librosa.frames_to_time(np.arange(len(rms)), sr=sr, hop_length=hop_length)

    energy = rms ** 2
    temporal_centroid = float(np.sum(times * energy) / (np.sum(energy) + 1e-12))

    peak_amplitude = float(np.max(np.abs(y)))
    crest_factor = float(peak_amplitude / (np.sqrt(np.mean(y ** 2)) + 1e-12))

    analytic_signal = hilbert(y)
    envelope = np.abs(analytic_signal)
    env_times = np.arange(len(envelope)) / sr
    step = max(1, len(envelope) // 2500)
    envelope_plot = envelope[::step]
    envelope_times_plot = env_times[::step]

    # Frequency-domain features
    spectral_centroid = librosa.feature.spectral_centroid(y=y, sr=sr, n_fft=frame_length, hop_length=hop_length)[0]
    spectral_bandwidth = librosa.feature.spectral_bandwidth(y=y, sr=sr, n_fft=frame_length, hop_length=hop_length)[0]
    spectral_contrast = librosa.feature.spectral_contrast(y=y, sr=sr, n_fft=frame_length, hop_length=hop_length)
    spectral_rolloff = librosa.feature.spectral_rolloff(y=y, sr=sr, n_fft=frame_length, hop_length=hop_length)[0]
    spectral_flatness = librosa.feature.spectral_flatness(y=y, n_fft=frame_length, hop_length=hop_length)[0]

    # Time-frequency features
    mfcc = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=n_mfcc, n_fft=frame_length, hop_length=hop_length)

    def series_summary(values):
        values = np.asarray(values, dtype=float)
        return {
            "mean": float(np.mean(values)),
            "min": float(np.min(values)),
            "max": float(np.max(values)),
            "std": float(np.std(values))
        }

    return {
        "metadata": {
            "sample_rate": int(sr),
            "duration": float(duration),
            "samples": int(len(y)),
            "channels": 1
        },
        "time": {
            "rms": series_summary(rms),
            "zcr": series_summary(zcr),
            "temporal_centroid": temporal_centroid,
            "peak_amplitude": peak_amplitude,
            "crest_factor": crest_factor,
            "rms_times": times.tolist(),
            "rms_values": rms.tolist(),
            "zcr_values": zcr.tolist(),
            "envelope_times": envelope_times_plot.tolist(),
            "envelope_values": envelope_plot.tolist()
        },
        "frequency": {
            "spectral_centroid": series_summary(spectral_centroid),
            "spectral_bandwidth": series_summary(spectral_bandwidth),
            "spectral_contrast": [series_summary(row) for row in spectral_contrast],
            "spectral_rolloff": series_summary(spectral_rolloff),
            "spectral_flatness": series_summary(spectral_flatness),
            "times": librosa.frames_to_time(np.arange(len(spectral_centroid)), sr=sr, hop_length=hop_length).tolist(),
            "centroid_values": spectral_centroid.tolist(),
            "bandwidth_values": spectral_bandwidth.tolist(),
            "contrast_values": spectral_contrast.tolist(),
            "rolloff_values": spectral_rolloff.tolist(),
            "flatness_values": spectral_flatness.tolist()
        },
        "mfcc": {
            "values": mfcc.tolist(),
            "times": librosa.frames_to_time(np.arange(mfcc.shape[1]), sr=sr, hop_length=hop_length).tolist()
        }
    }
