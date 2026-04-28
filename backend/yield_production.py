import pandas as pd
import pickle
import os
from sklearn.model_selection import train_test_split
from xgboost import XGBRegressor


class RiceYieldProduction:

    def __init__(self):

        self.data = pd.read_csv("yield_dataset.csv", sep="\t")
        self.model = None
        self.model_path = "yield_model.pkl"
        self.columns_path = "model_columns.pkl"

    def validate_data(self):

        print("Columns:", self.data.columns)
        print(self.data.isnull().sum())
        print("Dataset validated")

    def train_model(self):

        X = self.data[
            ["District_Name", "Soil_color", "Crop",
             "Fertilizer", "Area", "Rainfall", "Temperature"]
        ]

        y = self.data["Yield"]

        X = pd.get_dummies(X, drop_first=True)

        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.3, random_state=42
        )

        self.model = XGBRegressor(
            n_estimators=200,
            learning_rate=0.05,
            max_depth=6,
            random_state=42
        )

        self.model.fit(X_train, y_train)

        print("Train Score:", self.model.score(X_train, y_train))
        print("Test Score:", self.model.score(X_test, y_test))

        pickle.dump(self.model, open(self.model_path, "wb"))
        pickle.dump(X.columns, open(self.columns_path, "wb"))

        print("Model trained with XGBoost")

    def load_model(self):

        if not os.path.exists(self.model_path):
            print("Training model...")
            self.train_model()

        self.model = pickle.load(open(self.model_path, "rb"))

    def predict_yield(self, input_data):

        self.load_model()

        model_columns = pickle.load(open(self.columns_path, "rb"))

        input_df = pd.DataFrame([input_data])

        input_df = pd.get_dummies(input_df)

        input_df = input_df.reindex(columns=model_columns, fill_value=0)

        prediction = self.model.predict(input_df)[0]

        return float(prediction)

    def area_vs_predicted_graph(self, input_data):

        areas = []
        yields = []

        for a in range(1, 101, 5):

            input_data["Area"] = a

            pred = self.predict_yield(input_data)

            areas.append(a)
            yields.append(pred)

        return {"area": areas, "yield": yields}


