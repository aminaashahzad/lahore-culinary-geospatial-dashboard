from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np

app = Flask(__name__)
CORS(app) # Allows your React frontend to securely talk to this API

def get_processed_data():
    np.random.seed(42)
    hubs = {
        'Johar Town': {'lat': 31.4697, 'lon': 74.2728},
        'Gulberg': {'lat': 31.5204, 'lon': 74.3587},
        'DHA': {'lat': 31.4790, 'lon': 74.4100}
    }
    cuisines = ['Ramen/Japanese', 'Burgers/Fast Food', 'Continental/Pasta', 'Desi/Biryani']
    price_tiers = ['$', '$$', '$$$']
    
    data = []
    for i in range(60):
        hub = np.random.choice(list(hubs.keys()))
        lat = hubs[hub]['lat'] + np.random.uniform(-0.008, 0.008)
        lon = hubs[hub]['lon'] + np.random.uniform(-0.008, 0.008)
        cuisine = np.random.choice(cuisines)
        price = np.random.choice(price_tiers, p=[0.3, 0.5, 0.2])
        review_count = int(np.random.exponential(scale=300) + 10)
        rating = round(np.random.uniform(3.7, 4.7), 1)
        
        data.append({
            'id': f'LHR_{i+1:03d}', 'name': f'Culinary Spot {i+1}', 'hub': hub,
            'lat': lat, 'lng': lon, 'cuisine': cuisine, 'price_tier': price,
            'rating': rating, 'review_count': review_count
        })
    
    df = pd.DataFrame(data)
    # Inject Outliers
    df.loc[0, ['name', 'rating', 'review_count']] = ['The Secret Ramen House', 4.9, 3]
    df.loc[1, ['name', 'rating', 'review_count']] = ['Gourmet Burger Underground', 5.0, 5]
    df.loc[2, ['name', 'rating', 'review_count']] = ['Overrated Continental Hub', 2.3, 1450]
    
    # Process Outliers using Quantiles
    high_thresh = df['review_count'].quantile(0.85)
    low_thresh = df['review_count'].quantile(0.15)
    
    df['status'] = 'Standard'
    df.loc[(df['rating'] >= 4.7) & (df['review_count'] <= low_thresh), 'status'] = 'Hidden Gem'
    df.loc[(df['rating'] <= 3.2) & (df['review_count'] >= high_thresh), 'status'] = 'Critical Outlier'
    
    return df.to_dict(orient='records')

@app.route('/api/restaurants', methods=['GET'])
def restaurants():
    return jsonify(get_processed_data())

if __name__ == '__main__':
    app.run(debug=True, port=5000)