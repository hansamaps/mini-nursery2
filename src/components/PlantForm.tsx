import React from "react";
import type { PlantFormData } from "../types";

type PlantFormProps = {
  onAdd: (plant: PlantFormData) => void;
};

const PlantForm: React.FC<PlantFormProps> = ({ onAdd }) => {
  const [formData, setFormData] = React.useState<PlantFormData>({
    name: "",
    scientific: "",
    difficulty: "Easy", // default valid value
    light: "",
    water: "",
    rarity: "",
    description: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
    setFormData({
      name: "",
      scientific: "",
      difficulty: "Easy",
      light: "",
      water: "",
      rarity: "",
      description: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" />
      <input name="scientific" value={formData.scientific} onChange={handleChange} placeholder="Scientific Name" />
      <select name="difficulty" value={formData.difficulty} onChange={handleChange}>
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select>
      <input name="light" value={formData.light} onChange={handleChange} placeholder="Light" />
      <input name="water" value={formData.water} onChange={handleChange} placeholder="Water" />
      <input name="rarity" value={formData.rarity} onChange={handleChange} placeholder="Rarity" />
      <input name="description" value={formData.description} onChange={handleChange} placeholder="Description" />
      <button type="submit">Add Plant</button>
    </form>
  );
};

export default PlantForm;
