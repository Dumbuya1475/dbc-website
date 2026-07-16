import os
import json
import google.generativeai as genai
from PIL import Image
from dotenv import load_dotenv

# Load API key from .env file securely
load_dotenv()
genai.configure(api_key=api_key)

# Set up the model
model = genai.GenerativeModel('gemini-1.5-flash')

# 1. Point this to your main public images directory
base_image_folder = "./public/images" 
gallery_data = []

prompt = """
Analyze this image and return a JSON object with:
1. "category": A single-word category (e.g., "Event", "Workshop", "Team", "Landscape").
2. "footnote": A descriptive 1-2 sentence caption suitable for a website footnote.
Return ONLY raw JSON, no markdown formatting blocks.
"""

# 2. os.walk automatically searches all subfolders
for root, dirs, files in os.walk(base_image_folder):
    for filename in files:
        if filename.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')):
            # Full path for Python to open the image locally
            img_path = os.path.join(root, filename)
            
            # Generate the correct relative URL path for your website frontend
            # This converts "./public/images/events/pic.jpg" to "/images/events/pic.jpg"
            relative_src = os.path.relpath(img_path, "./public").replace("\\", "/")
            if not relative_src.startswith("/"):
                relative_src = "/" + relative_src

            print(f"Processing: {relative_src}...")
            
            try:
                img = Image.open(img_path)
                response = model.generate_content([prompt, img])
                
                # Parse the AI response and append the matching image source
                data = json.loads(response.text.strip())
                data["src"] = relative_src
                gallery_data.append(data)
                
            except Exception as e:
                print(f"Failed to process {filename}: {e}")

# Save the compiled data
with open("./gallery-data.json", "w") as f:
    json.dump(gallery_data, f, indent=4)

print("\nProcessing complete! Compiled gallery-data.json is ready.")