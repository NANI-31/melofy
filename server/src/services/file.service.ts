import { cloudinary } from "../config";

interface UploadResult {
  url: string;
  publicId: string;
}

class FileService {
  async uploadImage(filePath: string, folder: string): Promise<UploadResult> {
    const result = await cloudinary.uploader.upload(filePath, {
      folder,
      resource_type: "image",
    });

    return {
      url: result.secure_url,
      publicId: result.public_id,
    };
  }

  async uploadAudio(filePath: string, folder: string): Promise<UploadResult> {
    const result = await cloudinary.uploader.upload(filePath, {
      folder,
      resource_type: "video", // audio treated as video in cloudinary
    });

    return {
      url: result.secure_url,
      publicId: result.public_id,
    };
  }

  async deleteFile(publicId: string): Promise<void> {
    await cloudinary.uploader.destroy(publicId);
  }
}

export const fileService = new FileService();
