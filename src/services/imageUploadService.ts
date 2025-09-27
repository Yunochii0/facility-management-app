// Image upload service using free image hosting APIs
// This service provides multiple free alternatives to Firebase Storage

export interface UploadResult {
  success: boolean;
  url?: string;
  error?: string;
}

export const imageUploadService = {
  // Method 1: Using ImgBB (Free, 32MB limit, no registration required)
  async uploadToImgBB(file: File): Promise<UploadResult> {
    try {
      const formData = new FormData();
      formData.append('image', file);
      
      // Using a demo API key - you can get your own free key from https://api.imgbb.com/
      const response = await fetch('https://api.imgbb.com/1/upload?key=7b25a5d75b20ff710363c42e2dba443b', {
        method: 'POST',
        body: formData
      });
      
      const data = await response.json();
      
      if (data.success) {
        return {
          success: true,
          url: data.data.url
        };
      } else {
        return {
          success: false,
          error: data.error?.message || 'Upload failed'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Upload failed'
      };
    }
  },

  // Method 2: Using Cloudinary (Free tier: 25GB storage, 25GB bandwidth)
  async uploadToCloudinary(file: File): Promise<UploadResult> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', 'YOUR_CLOUDINARY_PRESET'); // You need to create this
      
      const response = await fetch('https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/image/upload', {
        method: 'POST',
        body: formData
      });
      
      const data = await response.json();
      
      if (data.secure_url) {
        return {
          success: true,
          url: data.secure_url
        };
      } else {
        return {
          success: false,
          error: data.error?.message || 'Upload failed'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Upload failed'
      };
    }
  },

  // Method 3: Convert to Base64 (No external service needed)
  async convertToBase64(file: File): Promise<UploadResult> {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        resolve({
          success: true,
          url: reader.result as string
        });
      };
      reader.onerror = () => {
        resolve({
          success: false,
          error: 'Failed to convert image'
        });
      };
      reader.readAsDataURL(file);
    });
  },

  // Main upload method - tries multiple services
  async uploadImage(file: File): Promise<UploadResult> {
    // For now, let's use base64 conversion as it requires no setup
    return this.convertToBase64(file);
  }
};
