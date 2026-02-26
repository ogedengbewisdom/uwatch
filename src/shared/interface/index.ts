export interface ICrewMember {
    name: string;
    role: string;
  }
  
  export interface IMovie {
    id: number;
    title: string;
    description: string;
    rating: number;
    genres: string[];
    cast: string[];
    crew: ICrewMember[];
    videoUrl: string;
    thumbnail: string;
    releaseDate: string;
    createdAt: string;
    updatedAt: string;
  }

  export interface IFavorite {
    id: number;
    movieId: number;
    createdAt: string;
    updatedAt: string;
  }


  export class CustomError extends Error {
    statusCode: number;
    originalError?: any;
    constructor(message: string, statusCode: number, originalError?: any) {
        super(message);
        this.statusCode = statusCode;
        this.originalError = originalError;
        this.name = 'CustomError';
        Object.setPrototypeOf(this, new.target.prototype);
    }
  }



  export interface IState {
    isLoading: boolean;
    error: string | null;
    statusCode: number | null;
    success: string | null;
  }