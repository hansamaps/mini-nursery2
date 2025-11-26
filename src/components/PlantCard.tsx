import React from 'react';
import type { Plant } from '../types';

interface PlantCardProps {
  plant: Plant;
  onDelete: (id: number) => void;
}

const PlantCard: React.FC<PlantCardProps> = ({ plant, onDelete }) => {
  const handleViewDetails = () => {
    alert(`Plant: ${plant.name}\nScientific: ${plant.scientific}\nDescription: ${plant.description}`);
  };

  return (
    <div>
      <h6 className="fw-bold">
        {plant.name} 
        <small className="text-muted"> ({plant.scientific})</small>
      </h6>
      
      <p className="small text-muted mb-2">{plant.description}</p>
      
      <div className="mb-2">
        <span className={`badge bg-${plant.difficulty === 'Easy' ? 'success' : plant.difficulty === 'Medium' ? 'warning' : 'danger'} me-2`}>
          {plant.difficulty}
        </span>
        <span className="badge bg-secondary">{plant.rarity}</span>
      </div>
      
      <div className="row mb-3">
        <div className="col-6">
          <small className="text-muted">Light</small>
          <div className="fw-bold">{plant.light}</div>
        </div>
        <div className="col-6">
          <small className="text-muted">Water</small>
          <div className="fw-bold">{plant.water}</div>
        </div>
      </div>
      
      <div className="d-flex gap-2">
        <button 
          className="btn btn-outline-primary btn-sm"
          onClick={handleViewDetails}
        >
          View Details
        </button>
        <button 
          className="btn btn-outline-danger btn-sm"
          onClick={() => onDelete(plant.id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default PlantCard;