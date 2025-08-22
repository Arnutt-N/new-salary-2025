#!/usr/bin/env python3
import json
import re

# Read the JavaScript file
with open('salaryData.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Extract the JSON array from the JavaScript file
start = content.find('[')
end = content.rfind(']') + 1
json_str = content[start:end]

# Parse the JSON data
try:
    data = json.loads(json_str)
    print(f"✅ Successfully parsed {len(data)} records")
except json.JSONDecodeError as e:
    print(f"❌ JSON parsing error: {e}")
    exit(1)

# Convert the data format
converted_data = []
for item in data:
    # Convert date format and add yearEffective
    if item.get('dateEffective') == '2024-05-01':
        item['dateEffective'] = '1/5/2024'
        item['yearEffective'] = 2024
    else:
        # Assume any other date should be 2025 format
        item['dateEffective'] = '1/5/2025'
        item['yearEffective'] = 2025
    
    converted_data.append(item)

# Write the converted data to JSON file
with open('salaryData.json', 'w', encoding='utf-8') as f:
    json.dump(converted_data, f, ensure_ascii=False, indent=2)

print(f"✅ Successfully converted {len(converted_data)} records to salaryData.json")

# Validate the conversion
domestic_2024 = len([r for r in converted_data if r['dateEffective'] == '1/5/2024' and r['eduInstitute'] == 'ในประเทศ'])
foreign_2024 = len([r for r in converted_data if r['dateEffective'] == '1/5/2024' and r['eduInstitute'] == 'ต่างประเทศ'])
total_2024 = len([r for r in converted_data if r['dateEffective'] == '1/5/2024'])

print(f"📊 Data statistics:")
print(f"   - Total records: {len(converted_data)}")
print(f"   - 2024 records: {total_2024}")
print(f"   - Domestic 2024: {domestic_2024}")
print(f"   - Foreign 2024: {foreign_2024}")
print(f"   - Sample record: {json.dumps(converted_data[0], ensure_ascii=False, indent=2)}")