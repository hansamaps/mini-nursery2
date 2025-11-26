import axios from 'axios';

// Task 10: User TypeScript type matching JSONPlaceholder structure
export interface User {
  id: number;
  name: string;
  email?: string;
  username?: string;
  phone?: string;
  website?: string;
  company?: {
    name: string;
    catchPhrase?: string;
    bs?: string;
  };
  address?: {
    street: string;
    suite?: string;
    city: string;
    zipcode?: string;
    geo?: {
      lat: string;
      lng: string;
    };
  };
}

// Task 10: Base URL for the API
const BASE_URL = 'https://jsonplaceholder.typicode.com/users';

// Task 10: Service functions using axios

/**
 * Get all users from the API
 * @returns Promise<User[]> - Array of users
 */
export const getUsers = async (): Promise<User[]> => {
  try {
    const response = await axios.get<User[]>(BASE_URL);
    return response.data;
  } catch (error) {
    console.error('Error fetching users:', error);
    throw new Error('Failed to fetch users from the API');
  }
};

/**
 * Get a single user by ID
 * @param id - User ID
 * @returns Promise<User> - Single user object
 */
export const getUser = async (id: number): Promise<User> => {
  try {
    const response = await axios.get<User>(`${BASE_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching user with ID ${id}:`, error);
    throw new Error(`Failed to fetch user with ID ${id}`);
  }
};

/**
 * Get users by name (search functionality)
 * @param name - Name to search for
 * @returns Promise<User[]> - Array of matching users
 */
export const getUsersByName = async (name: string): Promise<User[]> => {
  try {
    const allUsers = await getUsers();
    return allUsers.filter(user => 
      user.name.toLowerCase().includes(name.toLowerCase())
    );
  } catch (error) {
    console.error('Error searching users by name:', error);
    throw new Error('Failed to search users by name');
  }
};

/**
 * Get users by company name
 * @param companyName - Company name to search for
 * @returns Promise<User[]> - Array of matching users
 */
export const getUsersByCompany = async (companyName: string): Promise<User[]> => {
  try {
    const allUsers = await getUsers();
    return allUsers.filter(user => 
      user.company?.name.toLowerCase().includes(companyName.toLowerCase())
    );
  } catch (error) {
    console.error('Error searching users by company:', error);
    throw new Error('Failed to search users by company');
  }
};