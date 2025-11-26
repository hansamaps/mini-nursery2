import React, { useState, useMemo } from 'react';
import type { Plant } from './types';
import PlantList from './components/PlantList';
import PlantCard from './components/PlantCard';
import PlantForm from './components/PlantForm';
import Banner from './components/Banner';
import Header from './components/Header';
import Footer from './components/Footer';
import PeopleDropdown from './components/PeopleDropdown';
import type { User } from './service/UserService';

type AppProps = {
  plants: Plant[];
};

const App: React.FC<AppProps> = ({ plants: initialPlants }) => {
  const [plants, setPlants] = useState<Plant[]>(initialPlants);
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(initialPlants[0] || null);
  const [searchText, setSearchText] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');
  const [successMessage, setSuccessMessage] = useState('');

  const filteredPlants = useMemo(() => {
    return plants.filter(plant => {
      const matchesSearch = plant.name.toLowerCase().includes(searchText.toLowerCase()) ||
                          (plant.scientific && plant.scientific.toLowerCase().includes(searchText.toLowerCase()));
      
      const matchesDifficulty = difficultyFilter === 'All' || plant.difficulty === difficultyFilter;
      
      return matchesSearch && matchesDifficulty;
    });
  }, [plants, searchText, difficultyFilter]);

  const handleAdd = (newPlantData: Omit<Plant, 'id'>) => {
    const newPlant: Plant = {
      ...newPlantData,
      id: Math.max(0, ...plants.map(p => p.id)) + 1
    };
    
    setPlants(prevPlants => [...prevPlants, newPlant]);
    setSelectedPlant(newPlant);
    setSuccessMessage(`Successfully added "${newPlant.name}" to your collection!`);
    
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleDelete = (id: number) => {
    const plantToDelete = plants.find(p => p.id === id);
    
    if (plantToDelete && window.confirm(`Are you sure you want to remove "${plantToDelete.name}" from your collection?`)) {
      setPlants(prevPlants => prevPlants.filter(plant => plant.id !== id));
      
      if (selectedPlant?.id === id) {
        setSelectedPlant(plants[0] || null);
      }
      
      setSuccessMessage(`"${plantToDelete.name}" has been removed from your collection.`);
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const handlePlantSelect = (plant: Plant) => {
    setSelectedPlant(plant);
  };

  const handleUserSelect = (user: User) => {
    console.log('Selected user:', user);
  };

  const handleResetFilters = () => {
    setSearchText('');
    setDifficultyFilter('All');
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Header */}
      <Header />
      
      <div className="container py-4 flex-grow-1">
        {successMessage && (
          <div className="alert alert-success alert-dismissible fade show" role="alert">
            {successMessage}
            <button 
              type="button" 
              className="btn-close" 
              onClick={() => setSuccessMessage('')}
            ></button>
          </div>
        )}

        {/* Banner - Match lab sheet exactly */}
        <Banner>
          <h2 className="text-center mb-2">Welcome to the Mini Nursery</h2>
          <p className="text-center text-muted mb-0">Manage your plant collection efficiently and effortlessly.</p>
        </Banner>

        <div className="row mt-4">
          {/* Left Column - Match lab sheet layout */}
          <div className="col-md-4">
            {/* Search */}
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Search plants..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>

            {/* Plant List */}
            <div className="mb-4">
              <PlantList 
                plants={filteredPlants} 
                selectedId={selectedPlant?.id || null} 
                onSelect={handlePlantSelect} 
              />
            </div>

            {/* Reset Button */}
            <div className="mb-4">
              <button className="btn btn-outline-secondary w-100">
                Reset Selection (UI-only)
              </button>
            </div>

            {/* People Dropdown */}
            <div className="mb-4">
              <PeopleDropdown onSelect={handleUserSelect} />
            </div>

            {/* Difficulty Filter */}
            <div className="card">
              <div className="card-body">
                <h6 className="card-title">Filter by Difficulty</h6>
                <select 
                  className="form-select mb-2"
                  value={difficultyFilter}
                  onChange={(e) => setDifficultyFilter(e.target.value)}
                >
                  <option value="All">All Difficulties</option>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
                <button 
                  className="btn btn-outline-primary w-100"
                  onClick={handleResetFilters}
                >
                  Reset Filters
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Match lab sheet layout */}
          <div className="col-md-8">
            <div className="row">
              <div className="col-md-6">
                {/* Add Plant Form */}
                <div className="card mb-4">
                  <div className="card-body">
                    <h5 className="card-title">Add New Plant (UI-only)</h5>
                    <PlantForm onAdd={handleAdd} />
                  </div>
                </div>
              </div>
              
              <div className="col-md-6">
                {/* Featured Plant Card */}
                <div className="card">
                  <div className="card-body">
                    <h5 className="card-title">Featured Plant</h5>
                    {selectedPlant ? (
                      <PlantCard 
                        plant={selectedPlant} 
                        onDelete={handleDelete}
                      />
                    ) : (
                      <div className="text-center text-muted py-4">
                        <p className="mb-0">Select a plant to view details</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;