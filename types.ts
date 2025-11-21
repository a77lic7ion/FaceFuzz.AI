
export enum BeardStyle {
  Stubble = "Heavy Stubble",
  FullBeard = "Full Lumberjack Beard",
  Goatee = "Goatee",
  Moustache = "Chevron Moustache",
  Handlebar = "Handlebar Moustache",
  MuttonChops = "Mutton Chops",
  VanDyke = "Van Dyke",
  CircleBeard = "Circle Beard",
  Horseshoe = "Horseshoe Moustache",
  Garibaldi = "Garibaldi Beard"
}

export interface Preset {
  id: string;
  label: string;
  prompt: string;
  icon: string; // Key for BeardStyleIcon
}

export interface BeardColor {
  id: string;
  label: string;
  value: string; // Prompt value
  hex: string; // UI display color
}

export interface BeardDensity {
  id: string;
  label: string;
  value: string;
}

export interface AnalysisResult {
  faceShape: string;
  suggestion: string;
  ageEstimate: string;
}

export enum AppMode {
  Upload = 'UPLOAD',
  Editor = 'EDITOR'
}
