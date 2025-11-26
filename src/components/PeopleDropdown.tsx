import React, { useState, useEffect } from 'react';
import { getUsers, type User } from '../service/UserService';

interface PeopleDropdownProps {
  onSelect: (user: User) => void;
}

const PeopleDropdown: React.FC<PeopleDropdownProps> = ({ onSelect }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Task 10: Load users using getUsers() from UserService
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const userData = await getUsers();
        setUsers(userData);
      } catch (err) {
        setError('Failed to load users from API. Please try again later.');
        console.error('Error loading users:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleUserSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const userId = parseInt(e.target.value);
    if (userId) {
      const user = users.find(u => u.id === userId);
      if (user) {
        setSelectedUser(user);
        onSelect(user); // Task 10: Expose onSelect prop to parent
      }
    } else {
      setSelectedUser(null);
    }
  };

  // Task 10: Show loading state
  if (loading) {
    return (
      <div className="card p-3">
        <h6>Select a person</h6>
        <div className="d-flex justify-content-center align-items-center py-3">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading users...</span>
          </div>
          <span className="ms-2 text-muted">Loading users...</span>
        </div>
      </div>
    );
  }

  // Task 10: Show error state
  if (error) {
    return (
      <div className="card p-3">
        <h6>Select a person</h6>
        <div className="alert alert-danger" role="alert">
          <strong>Error:</strong> {error}
        </div>
        <button 
          className="btn btn-sm btn-outline-primary"
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="card p-3">
      <h6>Select a person</h6>
      
      <select 
        className="form-select mb-3" 
        onChange={handleUserSelect}
        defaultValue=""
      >
        <option value="">Choose a user...</option>
        {users.map(user => (
          <option key={user.id} value={user.id}>
            {user.name} {user.email && `(${user.email})`}
          </option>
        ))}
      </select>

      {selectedUser && (
        <div className="card bg-light border-0">
          <div className="card-body">
            <h6 className="card-title fw-bold text-primary">{selectedUser.name}</h6>
            {selectedUser.email && (
              <p className="card-text mb-1">
                <strong>Email:</strong> {selectedUser.email}
              </p>
            )}
            {selectedUser.phone && (
              <p className="card-text mb-1">
                <strong>Phone:</strong> {selectedUser.phone}
              </p>
            )}
            {selectedUser.company?.name && (
              <p className="card-text mb-1">
                <strong>Company:</strong> {selectedUser.company.name}
              </p>
            )}
            {selectedUser.address && (
              <p className="card-text mb-0">
                <strong>Address:</strong> {selectedUser.address.street}, {selectedUser.address.city}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PeopleDropdown;