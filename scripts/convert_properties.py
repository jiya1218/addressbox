import csv
import json
import re
import os

csv_path = r'c:\one drive folder\Desktop\scalezix\real2026-main\addressbox_clean_properties_dataset.csv'
output_json_path = r'c:\one drive folder\Desktop\scalezix\real2026-main\src\data\properties_dataset.json'

property_images_pool = [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80"
]

commercial_images_pool = [
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80"
]

villa_images_pool = [
    "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
]

land_images_pool = [
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80"
]

def slugify(text):
    return re.sub(r'[^a-z0-9]+', '-', text.lower()).strip('-')

def parse_price(price_str):
    if not price_str or "request" in price_str.lower():
        return 0, "Price on Request", "On Request"
    
    clean = price_str.replace("₹", "").strip()
    match = re.search(r'([\d\.]+)\s*(Cr|Lac|Lakh|K)?', clean, re.IGNORECASE)
    if match:
        val = float(match.group(1))
        unit = (match.group(2) or "").lower()
        if "cr" in unit:
            num = int(val * 10000000)
            return num, f"₹ {val:.2f} Cr".replace(".00", ""), "Cr"
        elif "lac" in unit or "lakh" in unit:
            num = int(val * 100000)
            return num, f"₹ {val:.2f} Lac".replace(".00", ""), "Lac"
        else:
            num = int(val)
            return num, f"₹ {num:,}", ""
    return 0, price_str, ""

def extract_bhk(bhk_str, title_str):
    combined = f"{bhk_str} {title_str}"
    m = re.search(r'(\d+)\s*BHK', combined, re.IGNORECASE)
    if m:
        return int(m.group(1))
    return 0

def extract_locality(raw_loc, url, title, city):
    if raw_loc and "loading map" not in raw_loc.lower():
        return raw_loc.strip()
    
    if url:
        title_slug = slugify(title)
        m = re.search(r'-in-(.*?)-(ahmedabad|gandhinagar)', url, re.IGNORECASE)
        if m:
            middle = m.group(1).lower()
            if middle.startswith(title_slug + '-'):
                loc_part = middle[len(title_slug) + 1:]
            elif middle.startswith(title_slug):
                loc_part = middle[len(title_slug):].strip('-')
            else:
                loc_part = middle.split('-')[-1]
            if loc_part:
                return loc_part.replace('-', ' ').title()
    return city

properties = []

with open(csv_path, 'r', encoding='utf-8-sig') as f:
    reader = csv.DictReader(f)
    for idx, row in enumerate(reader, start=1):
        main_cat = row.get('Main Category', '').strip()
        sub_cat = row.get('Sub-Category', '').strip()
        title = row.get('Property / Project Title', '').strip()
        tx_type = row.get('Listing Transaction Type', 'Sale').strip()
        price_raw = row.get('Total Price', '').strip()
        price_num, price_str, price_unit = parse_price(price_raw)
        bhk_raw = row.get('BHK Configuration', '').strip()
        bhk = extract_bhk(bhk_raw, title)
        
        built_up = row.get('Built-up Area (Sq Ft)', '').strip()
        carpet = row.get('Carpet Area (Sq Ft)', '').strip()
        area_str = built_up or carpet or "Area on Request"
        
        dev = row.get('Developer / Builder', '').strip()
        if not dev or dev in ["Ahmedabad", "Gandhinagar"]:
            dev = f"{title.split()[0]} Developers" if title else "Verified Builder"
            
        city = row.get('City', '').strip() or "Ahmedabad"
        state = row.get('State', '').strip() or "Gujarat"
        url = row.get('Property Page URL', '').strip()
        raw_loc = row.get('Locality', '').strip()
        locality = extract_locality(raw_loc, url, title, city)
        
        rera = row.get('RERA Registration ID', '').strip()
        launch = row.get('Date of Launch', '').strip()
        possession = row.get('Date of Possession', '').strip()
        status = row.get('Construction Status', '').strip() or "Ready to Move"
        total_units = row.get('Total Units', '').strip()
        total_blocks = row.get('Total Blocks', '').strip()

        # Choose images based on category
        if "Commercial" in main_cat:
            img_pool = commercial_images_pool
        elif "Villa" in main_cat:
            img_pool = villa_images_pool
        elif "Land" in main_cat or "Plot" in main_cat:
            img_pool = land_images_pool
        else:
            img_pool = property_images_pool
            
        img1 = img_pool[(idx - 1) % len(img_pool)]
        img2 = img_pool[(idx + 2) % len(img_pool)]
        img3 = img_pool[(idx + 4) % len(img_pool)]
        
        prop_type = "Commercial" if "Commercial" in main_cat else ("Plots & Land" if "Plots" in main_cat else "Residential")
        
        item = {
            "id": idx + 100, # offset from static ids
            "name": title,
            "developer": dev,
            "type": prop_type,
            "mainCategory": main_cat,
            "subType": sub_cat or main_cat,
            "bhk": bhk,
            "price": price_num,
            "priceUnit": price_unit,
            "priceString": price_str,
            "locality": locality,
            "city": city,
            "state": state,
            "area": area_str,
            "builtUpArea": built_up,
            "carpetArea": carpet,
            "launchDate": launch,
            "possessionDate": possession,
            "constructionStatus": status,
            "totalUnits": total_units,
            "totalBlocks": total_blocks,
            "reraId": rera,
            "address": f"{title}, {locality}, {city}, {state}",
            "images": [img1, img2, img3],
            "purpose": "Buy" if tx_type.lower() == "sale" else "Rent",
            "url": url,
            "isVerified": True,
            "isNewLaunch": "launch" in status.lower(),
            "amenities": ["24x7 Security", "Car Parking", "Landscaped Garden", "EV Charging Point", "High Speed Lift", "Club House"],
            "description": f"Verified {sub_cat or main_cat} property '{title}' by {dev} located in {locality}, {city}, {state}. RERA ID: {rera or 'N/A'}. Possession: {possession or 'Ready'}."
        }
        properties.append(item)

os.makedirs(os.path.dirname(output_json_path), exist_ok=True)
with open(output_json_path, 'w', encoding='utf-8') as f:
    json.dump(properties, f, indent=2)

print(f"Successfully converted {len(properties)} properties with precise localities to {output_json_path}")
