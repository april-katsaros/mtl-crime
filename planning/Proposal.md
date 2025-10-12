# Montreal's Crime Rate Visualizer

## Data

1. Montreal Crime Data
   - CSV file
   - +/\- 136k lines, the most recent data will be taken
   - Data to be used from the CSV
     - Category
     - Date
     - City
     - Neighbourhood
     - Year
     - Longtitude
     - Latitude

## API

1. Where endpoint (no params) =>
   - Id 
   - City
   - Neighbourhood
   - Coords
Similar to select all, but not getting all the info at once

2. What + When endpoint (id) => 
   - Id
   - City
   - Neighbourhood
   - Coords
   - Category
   - Date
   - Year
More in-depth view of a specific entry. 
Includes data from the previous endpoint

## Visualisation

- Shaded map / points map
- Charts

## Views

1. Map View
2. Charts View

The user will learn how crime rate evolves through time in Montreal

## Functionality

- Clicking
- Scrolling
- Filtering
- Sorting
- Modal Interactions

## Features and Priorities

- Core: 
  - Displaying maps
  - Displaying charts
- Extra:
  - Sorting/Filtering map + animations
  - Customizable charts
    - Specify range, data to show, etc

## Dependencies
- Chart.js
- React Leaflet
- <sub><em>Note: Deps will be updated, once clear challenges will rise.</em></sub>