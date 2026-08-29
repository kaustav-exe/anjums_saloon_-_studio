import os
from PIL import Image

media_dir = r"C:\Users\Kaustav\.gemini\antigravity-ide\brain\13ec140e-8c5c-455c-bcd6-85a192dea522\.tempmediaStorage"
img1_path = os.path.join(media_dir, "media_1787991128273.png") # Logo image
img2_path = os.path.join(media_dir, "media_1787991201927.png") # QR image

public_dir = r"c:\Users\Kaustav\Downloads\anjum's_saloon\anjums-salon\public"

# Process Logo Image
im1 = Image.open(img1_path)
print("im1 size:", im1.size)
# The image might be rotated. Let's inspect coordinates or rotate 90 deg counter-clockwise / clockwise if needed.
# In the prompt thumbnail, Reference 1 is a black card rotated 90 degrees counter-clockwise on a laptop top lid.
# Rotating 90 degrees clockwise or counter-clockwise puts ANJUM'S right-side up!
# Let's rotate 90 degrees clockwise (270) or 90 counter-clockwise (90).
# Let's save a rotated version and crop the card bounds.

# Let's check orientation:
# Bounding box of card in img1 (1200x1600 approx):
# Card occupies x: [150, 900], y: [430, 1550] approx.
w1, h1 = im1.size
card1 = im1.crop((w1 * 0.1, h1 * 0.25, w1 * 0.8, h1 * 0.95))
card1_rot = card1.rotate(-90, expand=True) # or rotate 90
card1_rot.save(os.path.join(public_dir, "official-logo-card.png"))

# Also crop just the logo mark + text:
logo_cropped = card1_rot.crop((card1_rot.width * 0.15, card1_rot.height * 0.2, card1_rot.width * 0.85, card1_rot.height * 0.8))
logo_cropped.save(os.path.join(public_dir, "official-brand-logo.png"))

# Process QR Image (Reference Image 2)
im2 = Image.open(img2_path)
print("im2 size:", im2.size)
w2, h2 = im2.size
# Reference 2 is black card on laptop. Card occupies x: [0.15, 0.8], y: [0.2, 0.95].
card2 = im2.crop((w2 * 0.15, h2 * 0.2, w2 * 0.8, h2 * 0.95))
card2_rot = card2.rotate(-90, expand=True) # or 90
card2_rot.save(os.path.join(public_dir, "official-qr-card.png"))

# Crop just the QR code square:
# In rotated card, QR code is in upper/left half.
qr_crop = card2_rot.crop((card2_rot.width * 0.2, card2_rot.height * 0.05, card2_rot.width * 0.8, card2_rot.height * 0.55))
qr_crop.save(os.path.join(public_dir, "official-qr-code.png"))

print("Brand assets extracted successfully!")
