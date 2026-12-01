import numpy as np
from PIL import Image, ImageFilter

# Refine Portrait Depth Map so hair/collar are solid foreground (no black dip in hair!)
pt_im = Image.open('Gowtham pt img .jpeg').convert('RGB')
pt_arr = np.array(pt_im, dtype=np.float32) / 255.0
h, w, _ = pt_arr.shape
yy, xx = np.mgrid[0:h, 0:w]
nx = (xx / w - 0.5) * 2.0
ny = (yy / h - 0.5) * 2.0

luma = np.max(pt_arr, axis=2)
fg_mask = np.clip((luma - 0.02) / 0.05, 0.0, 1.0)

# Solid oval mask covering hair, head, neck, blazer torso
head_ellipse = ((nx / 0.44)**2 + ((ny + 0.14) / 0.54)**2) < 1.0
torso_ellipse = ((nx / 0.85)**2 + ((ny - 0.82) / 0.65)**2) < 1.0
solid_subject = (head_ellipse | torso_ellipse).astype(np.float32)

silhouette = np.maximum(fg_mask, solid_subject * 0.95)
sil_img = Image.fromarray((silhouette * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(15)).filter(ImageFilter.GaussianBlur(radius=12))
sil = np.array(sil_img, dtype=np.float32) / 255.0

face_bump = np.exp(-((nx / 0.25)**2 + ((ny + 0.12) / 0.28)**2)) * 0.44
chest_bump = np.exp(-((nx / 0.52)**2 + ((ny - 0.55) / 0.45)**2)) * 0.30
depth_pt = sil * (0.48 + face_bump + chest_bump) + (1.0 - sil) * 0.05
depth_pt = np.clip(depth_pt, 0.0, 1.0)
Image.fromarray((depth_pt * 255).astype(np.uint8), mode='L').filter(ImageFilter.GaussianBlur(radius=12)).save('assets/gowtham-portrait-depth.webp', 'WEBP', quality=92)
print('Refined assets/gowtham-portrait-depth.webp')
