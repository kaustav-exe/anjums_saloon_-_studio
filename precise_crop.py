import os
from PIL import Image, ImageOps

media_dir = r"C:\Users\Kaustav\.gemini\antigravity-ide\brain\13ec140e-8c5c-455c-bcd6-85a192dea522\.tempmediaStorage"
img1_path = os.path.join(media_dir, "media_1787991128273.png") # Logo image
img2_path = os.path.join(media_dir, "media_1787991201927.png") # QR image

public_dir = r"c:\Users\Kaustav\Downloads\anjum's_saloon\anjums-salon\public"

# --- Logo Card (img1: 1477x4096) ---
im1 = Image.open(img1_path)
# Rotate 90 degrees counter-clockwise to make it upright
im1_rot = im1.rotate(90, expand=True) # size: (4096, 1477)
# Crop card bounding box: x: 1100 to 3100, y: 350 to 1350
logo_card = im1_rot.crop((1100, 320, 3050, 1350))
logo_card.save(os.path.join(public_dir, "official-logo-card.png"))

# Crop logo content (the white 'A' with red slash, ANJUM'S, salon & studio):
logo_only = logo_card.crop((150, 100, 1800, 930))
logo_only.save(os.path.join(public_dir, "official-logo.png"))

# --- QR Card (img2: 415x1005) ---
im2 = Image.open(img2_path)
# Rotate 90 degrees counter-clockwise
im2_rot = im2.rotate(90, expand=True) # size: (1005, 415)
# Crop card bounding box: x: 180 to 800, y: 90 to 380
qr_card = im2_rot.crop((170, 85, 800, 380))
qr_card.save(os.path.join(public_dir, "official-qr-card.png"))

# Crop QR code box:
qr_only = qr_card.crop((230, 20, 500, 280))
qr_only.save(os.path.join(public_dir, "official-qr-code.png"))

print("Precise crops completed!")
