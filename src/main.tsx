import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import type { Plant } from './types';

// Sample plants
const samplePlants: Plant[] = [
  {
    id: 1,
    name: 'Monstera Deliciosa',
    scientific: 'Monstera deliciosa',
    difficulty: 'Medium',
    light: 'Bright',
    water: 'Moderate',
    rarity: 'Common',
    description: 'Known for its iconic split leaves and tropical look.'
  },
  {
    id: 2,
    name: 'String of Hearts',
    scientific: 'Ceropegia woodii',
    difficulty: 'Easy',
    light: 'Medium',
    water: 'Low',
    rarity: 'Uncommon',
    description: 'Trailing succulent with heart-shaped leaves.'
  },
  {
    id: 3,
    name: 'ZZ Plant',
    scientific: 'Zamioculcas zamiifolia',
    difficulty: 'Easy',
    light: 'Low',
    water: 'Low',
    rarity: 'Common',
    description: 'Very hardy plant with glossy green leaves.'
  }
];

// Render app
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App plants={samplePlants} />
  </React.StrictMode>
);
