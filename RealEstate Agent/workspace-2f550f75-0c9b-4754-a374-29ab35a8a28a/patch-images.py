import os
import sys

print("Patching image paths in build output...")

out_dir = "out"
if not os.path.isdir(out_dir):
    print("Error: 'out' directory not found!")
    sys.exit(1)

old_prefix = "/images/"
new_prefix = "/DemoWebsites/RealEstateAgent/images/"

file_count = 0
patch_count = 0

for root, dirs, files in os.walk(out_dir):
    for file in files:
        if file.endswith((".html", ".js", ".css", ".txt")):
            filepath = os.path.join(root, file)
            with open(filepath, "r", encoding="utf-8", errors="ignore") as f:
                content = f.read()
            
            if old_prefix in content:
                print(f"  Patching {filepath}...")
                new_content = content.replace(old_prefix, new_prefix)
                with open(filepath, "w", encoding="utf-8") as f:
                    f.write(new_content)
                file_count += 1
                patch_count += content.count(old_prefix)

print(f"Done! Patched {patch_count} occurrences across {file_count} files.")
