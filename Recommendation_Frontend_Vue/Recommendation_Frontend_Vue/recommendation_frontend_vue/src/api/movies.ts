const API_URL = "http://localhost:5000";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface ApiResponse<T = any> {
  data: T;
  status: number;
  statusText: string;
}

export const searchMovies = async (query: string, filters?: {
  genre?: string;
  director?: string;
  actor?: string;
}): Promise<ApiResponse> => {
  const params: Record<string, string> = { q: query };

  if (filters?.genre) params.genre = filters.genre;
  if (filters?.director) params.director = filters.director;
  if (filters?.actor) params.actor = filters.actor;

  const queryString = new URLSearchParams(params).toString();
  const response = await fetch(`${API_URL}/movies/search?${queryString}`);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();

  return {
    data,
    status: response.status,
    statusText: response.statusText
  };
};

export const getAllMovies = async (): Promise<ApiResponse> => {
  const response = await fetch(`${API_URL}/movies/`);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();

  return {
    data,
    status: response.status,
    statusText: response.statusText
  };
};

export const getMovie = async (id: number): Promise<ApiResponse> => {
  const response = await fetch(`${API_URL}/movies/${id}`);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();

  return {
    data,
    status: response.status,
    statusText: response.statusText
  };
};
