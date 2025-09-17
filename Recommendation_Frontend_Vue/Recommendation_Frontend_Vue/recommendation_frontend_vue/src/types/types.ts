export interface Movie {
  id: number
  title: string
  rating?: number
  poster_url: string
  video_path?: string
}

export interface Genre {
  id: number;
  name: string;
}
