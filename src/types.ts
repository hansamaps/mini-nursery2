export type Plant = {
  id: number;
  name: string;
  scientific: string;
  difficulty: "Easy" | "Medium" | "Hard"; // <-- strict union
  light: string;
  water: string;
  rarity: string;
  description: string;
};

// PlantFormData is the data you get from the form (without id)
export type PlantFormData = Omit<Plant, "id">;
