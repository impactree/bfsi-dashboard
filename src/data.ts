import { PhysicalRiskCollection } from './types';

export const physicalRiskData: PhysicalRiskCollection = {
  "type": "FeatureCollection",
  "metadata": {
    "company_name": "Indus Towers Limited",
    "lei": "335800GW8ASOBX4WEL25",
    "generated_at": "2026-04-01T10:00:00.000000+00:00",
    "engine_version": "Rubicr Caetis PRE v1.1",
    "notes": "Dummy testing file. Sea level scores from GEE model output. Heat stress scores are calibrated proxies. Flood, cyclone, drought scores are zero pending module integration. Final physical_risk_score reflects sea level (weight 0.15) and heat stress (weight 0.15) only.",
    "weights": {
      "flood": 0.2,
      "cyclone": 0.25,
      "sea_level": 0.15,
      "drought": 0.25,
      "heat_stress": 0.15
    },
    "total_locations": 23
  },
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [77.0856, 28.4943]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "DLF Cyber City Tower A, Gurugram",
        "latitude": 28.4943,
        "longitude": 77.0856,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 236.0,
        "corrected_elevation_m": 236.0,
        "distance_to_coast_km": 50.0,
        "sea_level_severity_100": 0.0,
        "sea_level_probability_100": 0.0,
        "sea_level_base_risk_100": 0.0,
        "sea_level_rpn": 0.0,
        "heat_stress_score": 58.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 0.0,
        "physical_risk_score": 8.7
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [80.2209, 13.0569]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "ESPEE IT Park, Chennai",
        "latitude": 13.0569,
        "longitude": 80.2209,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 11.0,
        "corrected_elevation_m": 7.0,
        "distance_to_coast_km": 8.0,
        "sea_level_severity_100": 16.5,
        "sea_level_probability_100": 42.0,
        "sea_level_base_risk_100": 6.93,
        "sea_level_rpn": 6.93,
        "heat_stress_score": 47.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 6.93,
        "physical_risk_score": 8.09
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [88.4339, 22.5726]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "Bidhannagar, Kolkata",
        "latitude": 22.5726,
        "longitude": 88.4339,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 7.0,
        "corrected_elevation_m": 3.0,
        "distance_to_coast_km": 2.0,
        "sea_level_severity_100": 54.9,
        "sea_level_probability_100": 78.0,
        "sea_level_base_risk_100": 42.82,
        "sea_level_rpn": 42.82,
        "heat_stress_score": 49.5,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 42.82,
        "physical_risk_score": 13.85
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [75.8872, 22.7196]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "Vijay Nagar, Indore",
        "latitude": 22.7196,
        "longitude": 75.8872,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 550.0,
        "corrected_elevation_m": 550.0,
        "distance_to_coast_km": 12.0,
        "sea_level_severity_100": 0.0,
        "sea_level_probability_100": 0.0,
        "sea_level_base_risk_100": 0.0,
        "sea_level_rpn": 0.0,
        "heat_stress_score": 52.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 0.0,
        "physical_risk_score": 7.8
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [72.8697, 19.1136]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "Marol, Andheri East, Mumbai",
        "latitude": 19.1136,
        "longitude": 72.8697,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 11.0,
        "corrected_elevation_m": 7.0,
        "distance_to_coast_km": 5.0,
        "sea_level_severity_100": 16.5,
        "sea_level_probability_100": 48.0,
        "sea_level_base_risk_100": 7.92,
        "sea_level_rpn": 7.92,
        "heat_stress_score": 38.5,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 7.92,
        "physical_risk_score": 6.96
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [73.9143, 18.5679]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "Viman Nagar, Pune",
        "latitude": 18.5679,
        "longitude": 73.9143,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 575.0,
        "corrected_elevation_m": 575.0,
        "distance_to_coast_km": 5.0,
        "sea_level_severity_100": 0.0,
        "sea_level_probability_100": 0.0,
        "sea_level_base_risk_100": 0.0,
        "sea_level_rpn": 0.0,
        "heat_stress_score": 40.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 0.0,
        "physical_risk_score": 6.0
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [77.0935, 28.4595]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "Info Technology Park, Gurugram",
        "latitude": 28.4595,
        "longitude": 77.0935,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 218.0,
        "corrected_elevation_m": 218.0,
        "distance_to_coast_km": 50.0,
        "sea_level_severity_100": 0.0,
        "sea_level_probability_100": 0.0,
        "sea_level_base_risk_100": 0.0,
        "sea_level_rpn": 0.0,
        "heat_stress_score": 57.5,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 0.0,
        "physical_risk_score": 8.63
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [77.3910, 28.5355]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "Okaya Center, Noida",
        "latitude": 28.5355,
        "longitude": 77.3910,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 201.0,
        "corrected_elevation_m": 201.0,
        "distance_to_coast_km": 50.0,
        "sea_level_severity_100": 0.0,
        "sea_level_probability_100": 0.0,
        "sea_level_base_risk_100": 0.0,
        "sea_level_rpn": 0.0,
        "heat_stress_score": 55.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 0.0,
        "physical_risk_score": 8.25
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [76.3019, 10.0022]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "Palarivattom, Kochi",
        "latitude": 10.0022,
        "longitude": 76.3019,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 12.0,
        "corrected_elevation_m": 8.0,
        "distance_to_coast_km": 5.0,
        "sea_level_severity_100": 12.2,
        "sea_level_probability_100": 42.0,
        "sea_level_base_risk_100": 5.12,
        "sea_level_rpn": 5.12,
        "heat_stress_score": 36.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 5.12,
        "physical_risk_score": 6.17
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [77.0934, 28.4944]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "DLF Cyber City Tower B, Gurugram",
        "latitude": 28.4944,
        "longitude": 77.0934,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 246.0,
        "corrected_elevation_m": 246.0,
        "distance_to_coast_km": 50.0,
        "sea_level_severity_100": 0.0,
        "sea_level_probability_100": 0.0,
        "sea_level_base_risk_100": 0.0,
        "sea_level_rpn": 0.0,
        "heat_stress_score": 58.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 0.0,
        "physical_risk_score": 8.7
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [78.3678, 17.4401]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "Gachibowli, Hyderabad",
        "latitude": 17.4401,
        "longitude": 78.3678,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 605.0,
        "corrected_elevation_m": 605.0,
        "distance_to_coast_km": 12.0,
        "sea_level_severity_100": 0.0,
        "sea_level_probability_100": 0.0,
        "sea_level_base_risk_100": 0.0,
        "sea_level_rpn": 0.0,
        "heat_stress_score": 48.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 0.0,
        "physical_risk_score": 7.2
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [85.8245, 20.2961]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "Kanan Vihar, Bhubaneswar",
        "latitude": 20.2961,
        "longitude": 85.8245,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 35.0,
        "corrected_elevation_m": 35.0,
        "distance_to_coast_km": 20.0,
        "sea_level_severity_100": 0.0,
        "sea_level_probability_100": 0.0,
        "sea_level_base_risk_100": 0.0,
        "sea_level_rpn": 0.0,
        "heat_stress_score": 46.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 0.0,
        "physical_risk_score": 6.9
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [81.6296, 21.2514]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "Raipur, Chhattisgarh",
        "latitude": 21.2514,
        "longitude": 81.6296,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 283.0,
        "corrected_elevation_m": 283.0,
        "distance_to_coast_km": 12.0,
        "sea_level_severity_100": 0.0,
        "sea_level_probability_100": 0.0,
        "sea_level_base_risk_100": 0.0,
        "sea_level_rpn": 0.0,
        "heat_stress_score": 53.5,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 0.0,
        "physical_risk_score": 8.03
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [85.1376, 25.6093]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "Buddha Colony, Patna",
        "latitude": 25.6093,
        "longitude": 85.1376,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 58.0,
        "corrected_elevation_m": 58.0,
        "distance_to_coast_km": 5.0,
        "sea_level_severity_100": 0.0,
        "sea_level_probability_100": 0.0,
        "sea_level_base_risk_100": 0.0,
        "sea_level_rpn": 0.0,
        "heat_stress_score": 51.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 0.0,
        "physical_risk_score": 7.65
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [75.7873, 26.9124]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "Ashok Nagar, Jaipur",
        "latitude": 26.9124,
        "longitude": 75.7873,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 432.0,
        "corrected_elevation_m": 432.0,
        "distance_to_coast_km": 50.0,
        "sea_level_severity_100": 0.0,
        "sea_level_probability_100": 0.0,
        "sea_level_base_risk_100": 0.0,
        "sea_level_rpn": 0.0,
        "heat_stress_score": 62.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 0.0,
        "physical_risk_score": 9.3
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [77.6101, 12.9166]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "BTM 1st Stage, Bengaluru",
        "latitude": 12.9166,
        "longitude": 77.6101,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 898.0,
        "corrected_elevation_m": 898.0,
        "distance_to_coast_km": 5.0,
        "sea_level_severity_100": 0.0,
        "sea_level_probability_100": 0.0,
        "sea_level_base_risk_100": 0.0,
        "sea_level_rpn": 0.0,
        "heat_stress_score": 22.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 0.0,
        "physical_risk_score": 3.3
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [78.4072, 17.4317]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "Jubilee Hills, Hyderabad",
        "latitude": 17.4317,
        "longitude": 78.4072,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 551.0,
        "corrected_elevation_m": 551.0,
        "distance_to_coast_km": 12.0,
        "sea_level_severity_100": 0.0,
        "sea_level_probability_100": 0.0,
        "sea_level_base_risk_100": 0.0,
        "sea_level_rpn": 0.0,
        "heat_stress_score": 45.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 0.0,
        "physical_risk_score": 6.75
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [72.5169, 23.0395]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "Thaltej, Ahmedabad",
        "latitude": 23.0395,
        "longitude": 72.5169,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 48.0,
        "corrected_elevation_m": 48.0,
        "distance_to_coast_km": 50.0,
        "sea_level_severity_100": 0.0,
        "sea_level_probability_100": 0.0,
        "sea_level_base_risk_100": 0.0,
        "sea_level_rpn": 0.0,
        "heat_stress_score": 67.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 0.0,
        "physical_risk_score": 10.05
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [77.1579, 28.5245]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "Vasant Kunj, New Delhi",
        "latitude": 28.5245,
        "longitude": 77.1579,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 262.0,
        "corrected_elevation_m": 262.0,
        "distance_to_coast_km": 50.0,
        "sea_level_severity_100": 0.0,
        "sea_level_probability_100": 0.0,
        "sea_level_base_risk_100": 0.0,
        "sea_level_rpn": 0.0,
        "heat_stress_score": 56.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 0.0,
        "physical_risk_score": 8.4
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [78.9629, 20.5937]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "India (Generic)",
        "latitude": 20.5937,
        "longitude": 78.9629,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 247.0,
        "corrected_elevation_m": 247.0,
        "distance_to_coast_km": 12.0,
        "sea_level_severity_100": 0.0,
        "sea_level_probability_100": 0.0,
        "sea_level_base_risk_100": 0.0,
        "sea_level_rpn": 0.0,
        "heat_stress_score": 44.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 0.0,
        "physical_risk_score": 6.6
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [77.0857, 28.4942]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "Indus Towers 2 - DLF Cyber City Tower A, Gurugram",
        "latitude": 28.4942,
        "longitude": 77.0857,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 236.0,
        "corrected_elevation_m": 236.0,
        "distance_to_coast_km": 50.0,
        "sea_level_severity_100": 0.0,
        "sea_level_probability_100": 0.0,
        "sea_level_base_risk_100": 0.0,
        "sea_level_rpn": 0.0,
        "heat_stress_score": 58.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 0.0,
        "physical_risk_score": 8.7
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [80.2210, 13.0570]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "Indus Towers 2 - ESPEE IT Park, Chennai",
        "latitude": 13.0570,
        "longitude": 80.2210,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 11.0,
        "corrected_elevation_m": 7.0,
        "distance_to_coast_km": 8.0,
        "sea_level_severity_100": 16.5,
        "sea_level_probability_100": 42.0,
        "sea_level_base_risk_100": 6.93,
        "sea_level_rpn": 6.93,
        "heat_stress_score": 47.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 6.93,
        "physical_risk_score": 8.09
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [77.0935, 28.4945]
      },
      "properties": {
        "company": "Indus Towers Limited",
        "lei": "335800GW8ASOBX4WEL25",
        "location_name": "Indus Towers 2 - DLF Cyber City Tower B, Gurugram",
        "latitude": 28.4945,
        "longitude": 77.0935,
        "asset_type": "outdoor_infrastructure",
        "raw_elevation_m": 246.0,
        "corrected_elevation_m": 246.0,
        "distance_to_coast_km": 50.0,
        "sea_level_severity_100": 0.0,
        "sea_level_probability_100": 0.0,
        "sea_level_base_risk_100": 0.0,
        "sea_level_rpn": 0.0,
        "heat_stress_score": 58.0,
        "flood_score": 0.0,
        "cyclone_score": 0.0,
        "drought_score": 0.0,
        "sea_level_score": 0.0,
        "physical_risk_score": 8.7
      }
    }
  ]
};
