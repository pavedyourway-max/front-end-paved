import os
import glob

html_files = glob.glob('*.html')
for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # 1. Remove overflow-x-clip from nav tag
    old_nav = '<nav class="flex justify-center items-center h-16 border-b border-black/5 dark:border-white/10 relative overflow-x-clip">'
    new_nav = '<nav class="flex justify-center items-center h-16 border-b border-black/5 dark:border-white/10 relative">'
    content = content.replace(old_nav, new_nav)
    
    # 2. Revert the For You dropdown from left-0 back to left-1/2 -translate-x-1/2
    for_you_tag = '<a href="#" class="nav-link hover:text-[#18eb9a] transition" style="text-transform: none !important;">For You</a>'
    
    parts = content.split(for_you_tag)
    if len(parts) > 1:
        div_start = parts[1].find('<div class="absolute top-full ')
        if div_start != -1:
            div_end = parts[1].find('mt-3 w-48', div_start)
            if div_end != -1:
                class_str = parts[1][div_start:div_end]
                if 'left-0' in class_str:
                    new_class_str = '<div class="absolute top-full left-1/2 -translate-x-1/2 '
                    parts[1] = parts[1][:div_start] + new_class_str + parts[1][div_end:]
        
        content = for_you_tag.join(parts)
        
    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Reverted {file}")
