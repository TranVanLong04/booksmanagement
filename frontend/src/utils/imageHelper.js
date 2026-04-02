export const getImageUrl = (imagePath) => {
  if (!imagePath) return 'https://via.placeholder.com/400x520?text=Sách';
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  // The backend base URL
  const baseUrl = 'http://localhost:5000';
  const prefix = imagePath.startsWith('/') ? '' : '/';
  
  return `${baseUrl}${prefix}${imagePath}`;
};
