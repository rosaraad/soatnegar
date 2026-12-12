
from pathlib import Path
import uuid
from flask import Flask, render_template, request, flash
from werkzeug.utils import secure_filename
from audio_features import analyze_audio

BASE_DIR = Path(__file__).resolve().parent
UPLOAD_DIR = BASE_DIR / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)

ALLOWED_EXTENSIONS = {"wav", "mp3", "m4a", "flac", "ogg", "aac"}

app = Flask(__name__)
app.secret_key = "change-this-secret-key"
app.config["MAX_CONTENT_LENGTH"] = 30 * 1024 * 1024


def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


@app.route("/", methods=["GET", "POST"])
def index():
    result = None
    filename = None

    if request.method == "POST":
        uploaded = request.files.get("audio")

        if not uploaded or uploaded.filename == "":
            flash("لطفاً ابتدا یک فایل صوتی انتخاب کنید.")

        elif not allowed_file(uploaded.filename):
            flash("فرمت فایل پشتیبانی نمی‌شود. فایل WAV، MP3، M4A، FLAC یا OGG انتخاب کنید.")

        else:
            safe_name = secure_filename(uploaded.filename)
            stored_name = f"{uuid.uuid4().hex}_{safe_name}"
            path = UPLOAD_DIR / stored_name

            uploaded.save(path)

            try:
                result = analyze_audio(str(path))
                filename = safe_name
            except Exception as exc:
                flash(f"پردازش فایل انجام نشد: {exc}")
            finally:
                path.unlink(missing_ok=True)

    return render_template("index.html", result=result, filename=filename)


if __name__ == "__main__":
    app.run(debug=True)
