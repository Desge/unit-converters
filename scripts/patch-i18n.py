#!/usr/bin/env python3
"""
Patch script to add missing fr/de/ru/ar/hi/it translations to privacy/page.tsx
and terms/page.tsx in unit-converters.

Strategy: Read each file, find every Record<Locale, string> block that's missing
the 6 new locales, and insert the translations.
"""

import re
import os

BASE = "/Users/wubin/workspace/toolconv/unit-converters(unit.toolconv.com)/src/app/[locale]"

LOCALES_ORDER = ['en', 'zh', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'ru', 'ar', 'hi', 'it']
MISSING = ['fr', 'de', 'ru', 'ar', 'hi', 'it']

def extract_block_locales(block_text):
    """Extract which locales are present in a Record block."""
    found = set()
    for lang in LOCALES_ORDER:
        # Match lang: followed by quote or backtick
        if re.search(rf'\b{lang}:\s*[\'"`]', block_text):
            found.add(lang)
    return found

def find_record_blocks(content):
    """Find all Record<Locale, string> blocks and their positions."""
    blocks = []
    # Find patterns like: key: { ... } as Record<Locale, string>
    # The content between { and } can span many lines and contain nested {}
    lines = content.split('\n')
    i = 0
    while i < len(lines):
        line = lines[i]
        # Look for opening of a Record block: indent + key: {
        # But not inside a string
        match = re.match(r'^(\s+)(\w+):\s*\{$', line.rstrip())
        if match:
            start_line = i
            indent = match.group(1)
            key_name = match.group(2)
            # Find the matching closing brace + "as Record<Locale, string>"
            brace_depth = 1
            j = i + 1
            while j < len(lines) and brace_depth > 0:
                for ch in lines[j]:
                    if ch == '{':
                        brace_depth += 1
                    elif ch == '}':
                        brace_depth -= 1
                        if brace_depth == 0:
                            break
                if brace_depth == 0:
                    break
                j += 1
            
            if j < len(lines) and 'as Record<Locale, string>' in lines[j]:
                block_text = '\n'.join(lines[i:j+1])
                locales = extract_block_locales(block_text)
                missing = set(MISSING) - locales
                if missing:
                    blocks.append({
                        'key': key_name,
                        'start': i,
                        'end': j,
                        'locales': locales,
                        'missing': missing,
                        'indent': indent,
                    })
        i += 1
    return blocks

# We'll use a different approach: for each file, we'll generate the complete
# patched version by inserting translations after the last existing locale entry
# in each Record block.

# Since the translations are extensive, we'll define them as a mapping
# and insert them programmatically.

# For simplicity, we'll use sed-like replacement: find the last locale line
# (pt: ...) in each block and insert the 6 new locale lines after it.

def patch_file(filepath, translations_map):
    """
    Patch a file by inserting missing locale entries.
    translations_map: dict mapping block identifiers to {locale: translation_string}
    """
    with open(filepath, 'r') as f:
        content = f.read()
    
    lines = content.split('\n')
    blocks = find_record_blocks(content)
    
    # Process blocks in reverse order to preserve line numbers
    for block in reversed(blocks):
        start = block['start']
        end = block['end']
        missing = block['missing']
        indent = block['indent']
        
        # Find the last existing locale line (pt: usually)
        # We insert after the last locale entry, before the closing }
        last_locale_line = None
        for k in range(end - 1, start, -1):
            for lang in ['pt', 'es', 'ko', 'ja', 'zh', 'en']:
                if re.search(rf'^\s+{lang}:\s*', lines[k]):
                    last_locale_line = k
                    break
            if last_locale_line is not None:
                break
        
        if last_locale_line is None:
            print(f"  WARNING: Could not find last locale line for block at L{start+1}")
            continue
        
        # Determine the indentation of locale entries
        locale_indent = '    ' + indent  # Match existing indentation
        
        # Get the block identifier to look up translations
        # We need to figure out which section this belongs to
        # For headings/bodies, we need the section index
        
        # For now, we'll insert placeholder translations
        # The actual translations will be provided per-block
        new_lines = []
        for lang in MISSING:
            if lang in missing:
                # Look up translation
                trans = translations_map.get(block['key'], {}).get(lang)
                if trans is None:
                    # Try section-based lookup
                    # Find section index by counting sections before this block
                    section_idx = 0
                    for b in blocks:
                        if b['start'] < start and b['key'] == 'headings':
                            section_idx += 1
                    trans = translations_map.get(f"{block['key']}_{section_idx}", {}).get(lang)
                
                if trans is not None:
                    # Check if existing lines use single quotes or backticks
                    sample_line = lines[last_locale_line]
                    if '`' in sample_line:
                        # Template literal
                        new_lines.append(f"{locale_indent}{lang}: `{trans}`,")
                    elif "'" in sample_line:
                        new_lines.append(f"{locale_indent}{lang}: '{trans}',")
                    else:
                        new_lines.append(f"{locale_indent}{lang}: '{trans}',")
        
        # Insert new lines after last_locale_line
        for idx, new_line in enumerate(new_lines):
            lines.insert(last_locale_line + 1 + idx, new_line)
    
    with open(filepath, 'w') as f:
        f.write('\n'.join(lines))
    
    print(f"Patched {filepath}: {len(blocks)} blocks updated")

# This is a placeholder - the actual script will be more sophisticated
print("Patch script loaded. Ready to apply translations.")
