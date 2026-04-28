import pandas as pd
import numpy as np
import os

print(os.getcwd())
print(os.path.exists(r"C:\Users\Admin\Desktop\major project\cropdataset.csv"))

# Load dataset
df = pd.read_csv(r"C:\Users\boltk\Downloads\AI-based-soil-analysis-in-paddy-farming-main\backend\cropdataset.csv")

# Filter only rice/paddy records
rice_df = df[df['Crop'].str.lower() == 'rice'].copy()

# Create augmented copy of rice data
augment_df = rice_df.copy()

# Apply slight random variation (±5%)
for col in ['Nitrogen', 'Phosphorus', 'Potassium', 'pH', 'Rainfall', 'Temperature']:
    augment_df[col] = augment_df[col] * (
        1 + np.random.uniform(-0.05, 0.05, len(augment_df))
    )

# Combine original rice data + augmented rice data
final_df = pd.concat([rice_df, augment_df], ignore_index=True)

# Shuffle dataset
final_df = final_df.sample(frac=1).reset_index(drop=True)

# Check first few rows
print(final_df.head())

# Check for missing values
print(final_df.isnull().sum())

# Check data types
print(final_df.dtypes)

# Summary statistics
print(final_df.describe())

# Save to new CSV
final_df.to_csv("augment_rice.csv", index=False)

print("Augmented rice dataset created with", len(final_df), "records.")
