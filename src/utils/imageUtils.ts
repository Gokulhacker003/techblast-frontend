/**
 * Utility functions for handling image URLs in the application
 */

const BACKEND_BASE_URL = 'http://localhost:9090';

/**
 * Converts a relative image path to a full backend URL
 * @param imagePath - The relative path stored in the database (e.g., "uploads/event-logos/filename.jpg")
 * @returns Full URL to access the image from the backend
 */
export const getImageUrl = (imagePath: string | null | undefined): string => {
  // If no image path provided, return a placeholder
  if (!imagePath) {
    return 'https://via.placeholder.com/150x150/667eea/ffffff?text=No+Image';
  }
  
  // If it's already a full URL (starts with http), return as-is
  if (imagePath.startsWith('http')) {
    return imagePath;
  }
  
  // Convert relative path to backend API URL
  // Remove leading slash if present to avoid double slashes
  const cleanPath = imagePath.startsWith('/') ? imagePath.slice(1) : imagePath;
  
  return `${BACKEND_BASE_URL}/api/files/${cleanPath}`;
};

/**
 * Gets a placeholder image URL for events without logos
 * @param eventName - Name of the event to generate placeholder text
 * @returns Placeholder image URL
 */
export const getPlaceholderImageUrl = (eventName?: string): string => {
  const text = eventName 
    ? eventName.substring(0, 10).replace(/\s+/g, '+')
    : 'Event';
  
  return `https://via.placeholder.com/150x150/667eea/ffffff?text=${text}`;
};
