
import os
import pandas as pd
import requests
from google.cloud import storage
from urllib.parse import urlsplit
import json
import time


SPREADSHEET = "PublicDomainMovies_info_BY_GENRE_STARTER 2.xlsx"
SHEET_NAME = 0  
LOCAL_DL_DIR = "downloads"
GCS_BUCKET = "your-bucket-name"         
GCS_BASE_PREFIX = "movies"               
MAKE_PUBLIC = True                      


os.makedirs(LOCAL_DL_DIR, exist_ok=True)
client = storage.Client()  
bucket = client.bucket(GCS_BUCKET)

def filename_from_url(url):
    path = urlsplit(url).path
    return os.path.basename(path) or str(int(time.time()*1000))

def download(url, local_path):
    r = requests.get(url, stream=True, timeout=60)
    r.raise_for_status()
    with open(local_path, "wb") as f:
        for chunk in r.iter_content(32768):
            if chunk:
                f.write(chunk)

df = pd.read_excel(SPREADSHEET, sheet_name=SHEET_NAME)

items = []
for i, row in df.iterrows():
  
    title = str(row.get("title") or row.get("Title") or row.get("Movie") or "")
    year = row.get("year", "")
    runtime = row.get("runtime", "")
    poster_url = row.get("poster_url") or row.get("poster") or row.get("image_url")
    video_url = row.get("download_url") or row.get("video_url") or row.get("embed_url")
    description = row.get("description") or row.get("about") or ""

    if not (video_url or poster_url):
        continue

    item_id = (title.lower().replace(" ", "_")[:60] + f"_{i}").replace("'", "")
    local_poster = None
    local_video = None

    # Download poster
    if poster_url and str(poster_url).strip():
        fn = f"{item_id}__poster_{filename_from_url(poster_url)}"
        local_poster = os.path.join(LOCAL_DL_DIR, fn)
        try:
            download(poster_url, local_poster)
        except Exception as e:
            print("Poster download failed:", e)
            local_poster = None

    # Download video (optional; if too big you might skip and only store original link)
    if video_url and str(video_url).strip():
        fn = f"{item_id}__video_{filename_from_url(video_url)}"
        local_video = os.path.join(LOCAL_DL_DIR, fn)
        try:
            download(video_url, local_video)
        except Exception as e:
            print("Video download failed:", e)
            local_video = None

    # Upload to GCS
    gcs_poster_url = None
    gcs_video_url = None
    if local_poster and os.path.exists(local_poster):
        blob = bucket.blob(f"{GCS_BASE_PREFIX}/posters/{os.path.basename(local_poster)}")
        blob.upload_from_filename(local_poster)
        if MAKE_PUBLIC:
            blob.make_public()
            gcs_poster_url = blob.public_url
        else:
            gcs_poster_url = f"gs://{GCS_BUCKET}/{blob.name}"

    if local_video and os.path.exists(local_video):
        blob = bucket.blob(f"{GCS_BASE_PREFIX}/videos/{os.path.basename(local_video)}")
        blob.upload_from_filename(local_video)
        if MAKE_PUBLIC:
            blob.make_public()
            gcs_video_url = blob.public_url
        else:
            gcs_video_url = f"gs://{GCS_BUCKET}/{blob.name}"

    # fallback: if upload failed, keep original urls so widget can use them
    gcs_poster_url = gcs_poster_url or (poster_url if poster_url else "")
    gcs_video_url = gcs_video_url or (video_url if video_url else "")

    items.append({
        "id": item_id,
        "title": title,
        "year": str(year),
        "runtime": str(runtime),
        "poster": gcs_poster_url,
        "video": gcs_video_url,
        "description": str(description),
    })

# write metadata.json
meta_path = os.path.join(LOCAL_DL_DIR, "metadata.json")
with open(meta_path, "w", encoding="utf-8") as f:
    json.dump(items, f, indent=2, ensure_ascii=False)

print("Wrote metadata.json with", len(items), "items:", meta_path)
