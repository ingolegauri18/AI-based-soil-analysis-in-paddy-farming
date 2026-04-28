import pandas as pd

# Load dataset
df = pd.read_csv("cropdataset.csv")

# Clean column names
df.columns = df.columns.str.strip()

# Get unique districts
district_list = sorted(df["District_Name"].unique().tolist())


# --- STEP 1: Adjust NPK Based on Previous Crop ---
def adjust_npk(previous_crop):

    base_n = 80
    base_p = 40
    base_k = 40

    previous_crop = previous_crop.lower()

    if previous_crop == "rice":
        base_n -= 25
        base_p -= 10
    elif previous_crop == "wheat":
        base_n -= 15
        base_p -= 5
    elif previous_crop == "maize":
        base_n -= 20
    elif previous_crop == "legume":
        base_n += 20

    return base_n, base_p, base_k


# --- STEP 2: Get Rainfall From Dataset Based on District ---
def get_rainfall_by_district(district):

    district_data = df[df["District_Name"].str.lower() == district.lower()]

    if district_data.empty:
        return None

    rainfall = district_data["Rainfall"].mean()

    return round(rainfall, 2)


# --- STEP 3: Recommend Crop ---
def recommend_crop(n, p, k, rainfall, district):

    district_data = df[df["District_Name"].str.lower() == district.lower()]

    if district_data.empty:
        return "District not found in dataset"

    # Filter based on NPK similarity
    filtered = district_data[
        (district_data["Nitrogen"].between(n - 10, n + 10)) &
        (district_data["Phosphorus"].between(p - 10, p + 10)) &
        (district_data["Potassium"].between(k - 10, k + 10))
    ]

    if not filtered.empty:
        return filtered["Crop"].mode()[0]
    else:
        return "No suitable crop found"