export enum AppStatus {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  GENERATING = 'GENERATING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface GenerationResult {
  originalImage: string;
  generatedImage: string;
  prompt: string;
}

export interface LandscapeRequest {
  imageFile: File;
  prompt: string;
}
