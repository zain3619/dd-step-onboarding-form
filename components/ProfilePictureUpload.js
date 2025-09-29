'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { User, Upload, X } from 'lucide-react';
import { t } from '@/lib/translations';

export default function ProfilePictureUpload({ currentImage, onImageChange, className = '' }) {

  const [isUploading, setIsUploading] = useState(false);
   const [profilePictureUrl, setProfilePictureUrl] = useState(currentImage);
  const [error, setError] = useState(null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    if (!allowedTypes.includes(file.type)) {
      setError('Invalid file type. Only JPG and PNG files are allowed.');
      return;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      setError('File size exceeds 5MB limit.');
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      // Create a preview URL for immediate display
      const previewUrl = URL.createObjectURL(file);

      // Create FormData for upload
       const formData = new FormData();
      formData.append('file', file);

      // Upload the file
      const response = await fetch('/api/upload-file', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Upload error:', errorText);
        throw new Error(errorText || 'Failed to upload image');
      }

      const data = await response.json();

      if (data.success) {

        console.log('File uploaded successfully:', data.data.file_url);
        setProfilePictureUrl(data.data.file_url)
        onImageChange(data.data.file_url, previewUrl);
      } else {
        setError(data.message || 'Failed to upload image');
        URL.revokeObjectURL(previewUrl); // Clean up the preview URL
      }
    } catch (error) {
      console.error('Error uploading profile picture:', error);
      setError('Failed to upload image. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveImage = () => {
    onImageChange(null, null);
    setError(null);
  };

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <Label className="text-base font-medium mb-2">{t('profilePicture')}</Label>
      <div className="relative mb-4">
        {profilePictureUrl ? (
          <img
            src={`https://portal.digitaldistrict.ph${profilePictureUrl}`}
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover border-4 border-gray-200"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : (
          <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center border-4 border-gray-200">
            <User className="h-16 w-16 text-white" />
          </div>
        )}

        {profilePictureUrl && (
          <button
            onClick={handleRemoveImage}
            className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-1 shadow-md hover:bg-red-600 transition-colors"
            title="Remove image"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="flex flex-col items-center">
        <div className="relative">
          <input
            type="file"
            id="profile-picture"
            accept="image/png, image/jpeg, image/jpg"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            disabled={isUploading}
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isUploading}
            className="flex items-center"
          >
            <Upload className="mr-2 h-4 w-4" />
            {isUploading ? t('uploading') : t('uploadImage')}
          </Button>
        </div>
        {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
        <p className="text-xs text-gray-500 mt-2">{t('recommendedImageSize')}</p>
      </div>
    </div>
  );
}