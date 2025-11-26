import React from 'react';
import type { Plant } from '../types';

interface PlantListProps {
  plants: Plant[];
  selectedId: number | null;
  onSelect: (plant: Plant) => void;
}

const PlantList: React.FC<PlantListProps> = ({ plants, selectedId, onSelect }) => {
  return (
    <div className="list-group">
      {plants.map(plant => (
        <div
          key={plant.id}
          className={`list-group-item list-group-item-action ${
            selectedId === plant.id ? 'active' : ''
          }`}
          onClick={() => onSelect(plant)}
          style={{ cursor: 'pointer' }}
        >
          <div className="d-flex w-100 justify-content-between">
            <h6 className="mb-1 fw-bold">{plant.name}</h6>
            <small className={selectedId === plant.id ? 'text-light' : 'text-muted'}>
              {plant.difficulty}
            </small>
          </div>
          <p className="mb-1 small">{plant.scientific}</p>
          <small className={selectedId === plant.id ? 'text-light' : 'text-muted'}>
            {plant.rarity}
          </small>
        </div>
      ))}
    </div>
  );
};

export default PlantList;