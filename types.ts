
export enum ScreenStep {
  START = 0,
  OBJECTIVE = 1,
  TURN_STEPS = 2,
  MEEPLES = 3,
  SCORING = 4,
  MAJORITY = 5,
  SUMMARY = 6,
  GAME = 7
}

export interface MeepleType {
  id: string;
  name: string;
  role: string;
  color: string;
  icon: React.ReactNode;
  description: string;
}

// --- Game Logic Types ---

export type EdgeType = 'grass' | 'road' | 'city';
export type TileType = 'start' | 'road_straight' | 'road_curve' | 'city_cap' | 'city_edge' | 'monastery' | 'crossroad';

export interface TileDefinition {
  type: TileType;
  edges: [EdgeType, EdgeType, EdgeType, EdgeType]; // Top, Right, Bottom, Left (Clockwise 0,1,2,3)
  hasShield?: boolean;
  hasMonastery?: boolean;
}

export interface PlacedTile {
  x: number;
  y: number;
  tileId: string; // Unique ID for keying
  definition: TileDefinition;
  rotation: number; // 0, 1, 2, 3 (multiply by 90deg)
  placedBy: number; // Player Index
}

export interface GameState {
  board: Map<string, PlacedTile>; // Key "x,y"
  deck: TileDefinition[];
  currentTile: TileDefinition | null;
  players: { id: number, name: string, color: string }[];
  currentPlayerIndex: number;
  gameOver: boolean;
}
