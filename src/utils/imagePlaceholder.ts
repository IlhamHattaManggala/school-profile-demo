// Helper function untuk mendapatkan placeholder image yang andal
export const getPlaceholderImage = (width: number, height: number, text?: string) => {
  if (text) {
    return `https://via.placeholder.com/${width}x${height}/FF8A00/FFFFFF?text=${encodeURIComponent(text)}`;
  }
  return `https://picsum.photos/${width}/${height}?random=${Math.floor(Math.random() * 1000)}`;
};

// Helper untuk gambar Unsplash dengan format yang lebih andal
export const getUnsplashImage = (id: string, width: number, height: number) => {
  return `https://images.unsplash.com/photo-${id}?w=${width}&h=${height}&fit=crop&auto=format&q=80`;
};

