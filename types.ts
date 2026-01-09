
export interface UploadedImage {
  id: string;
  url: string;
  base64: string;
  name: string;
}

export enum CollageStatus {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
