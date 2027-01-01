import { UploadChoice } from "@core/types/file.type";

export const ENDPOINTS: Record<UploadChoice, string> = {
  avatar: 'FileManager/Avatar',
  image: 'FileManager/Image',
  file: 'FileManager/File',
  audio: 'FileManager/Audio',
  document: 'FileManager/Document',
  video: 'FileManager/Video',
};
