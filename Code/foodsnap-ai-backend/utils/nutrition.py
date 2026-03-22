# Nutrition Utility
import pandas as pd

# Load dataset once
df = pd.read_csv("data/nutrition.csv")

# Clean column
df['Food Item'] = df['Food Item'].str.lower()


def get_nutrition(food_name):
    """
    Fetch nutrition details for predicted food
    """
    food_name = food_name.lower()

    result = df[df['Food Item'] == food_name]

    if result.empty:
        return None

    return result.to_dict(orient='records')[0]
