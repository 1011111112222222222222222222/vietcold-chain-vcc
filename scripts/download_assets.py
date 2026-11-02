import os
import urllib.request
import ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

assets = {
    # HERO BANNERS
    "hero/hero_home_desktop.webp": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1920&h=800&q=80&fm=webp",
    "hero/hero_home_mobile.webp": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=768&h=1024&q=80&fm=webp",
    "hero/hero_about_banner.webp": "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1600&h=600&q=80&fm=webp",
    "hero/hero_catalog_banner.webp": "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=1600&h=600&q=80&fm=webp",

    # PRODUCTS
    # Mango
    "products/product_mango_pic1.webp": "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&h=800&q=80&fm=webp",
    "products/product_mango_pic2.webp": "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?auto=format&fit=crop&w=800&h=800&q=80&fm=webp",
    "products/product_mango_pack.webp": "https://images.unsplash.com/photo-1607349913338-fca6f7fc42d0?auto=format&fit=crop&w=800&h=800&q=80&fm=webp",
    # Durian (Freeze dried tropical fruit)
    "products/product_durian_pic1.webp": "https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&w=800&h=800&q=80&fm=webp",
    "products/product_durian_pic2.webp": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&h=800&q=80&fm=webp",
    "products/product_durian_pack.webp": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&h=800&q=80&fm=webp",
    # Dragonfruit
    "products/product_dragonfruit_pic1.webp": "https://images.unsplash.com/photo-1527325678964-54921661f888?auto=format&fit=crop&w=800&h=800&q=80&fm=webp",
    "products/product_dragonfruit_pic2.webp": "https://images.unsplash.com/photo-1517456793572-1d8efd6dc135?auto=format&fit=crop&w=800&h=800&q=80&fm=webp",
    # Yogurt cubes
    "products/product_yogurt_cube_pic1.webp": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&h=800&q=80&fm=webp",
    "products/product_yogurt_cube_pic2.webp": "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=800&h=800&q=80&fm=webp",
    # Banana
    "products/product_banana_pic1.webp": "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800&h=800&q=80&fm=webp",

    # FACILITIES
    "facilities/facility_cold_storage_01.webp": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&h=800&q=80&fm=webp",
    "facilities/facility_cold_storage_02.webp": "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1200&h=800&q=80&fm=webp",
    "facilities/facility_cleanroom_01.webp": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&h=800&q=80&fm=webp",
    "facilities/facility_loading_dock_01.webp": "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&h=800&q=80&fm=webp",

    # CERTIFICATIONS
    "certifications/cert_haccp.webp": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&h=600&q=80&fm=webp",
    "certifications/cert_iso_22000.webp": "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=600&h=600&q=80&fm=webp",
    "certifications/cert_fda.webp": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&h=600&q=80&fm=webp",
    "certifications/cert_halal.webp": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&h=600&q=80&fm=webp",
}

base_dir = "/Users/phanbach/Desktop/TheBaoUser/PhanBachWork/website/VCC/public/assets/images"

for rel_path, url in assets.items():
    full_path = os.path.join(base_dir, rel_path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, context=ctx) as response, open(full_path, 'wb') as out_file:
            data = response.read()
            out_file.write(data)
        print(f"Downloaded: {rel_path} ({len(data)} bytes)")
    except Exception as e:
        print(f"Failed {rel_path}: {e}")
