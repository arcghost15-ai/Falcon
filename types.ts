
export interface Movie {
  title: string;
  year: number;
  genre: string[];
  director: string;
  rating: number;
  synopsis: string;
  aiInsight: string;
  duration: string;
  durationMinutes: number;
  posterPrompt: string;
  cast: string[];
  // Torrent/Cloud Metadata
  fileSize: string;
  seeders: number;
  assetStatus: 'CLOUD_SYNCED' | 'SEEDING' | 'LOCATING';
  magnetLink: string;
  videoUrl: string; // Simulated stream/asset URL
}

export interface SearchResult {
  movies: Movie[];
  searchContext: string;
  sources: { title: string; uri: string }[];
}

export interface SearchState {
  loading: boolean;
  query: string;
  results: Movie[];
  sources: { title: string; uri: string }[];
  error: string | null;
}
