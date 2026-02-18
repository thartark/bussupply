// Utility to generate placeholder images with proper alt text
export const getPlaceholderImage = (productName: string, category: string): string => {
  const colors = {
    'Office Supplies': 'bg-blue-100 text-blue-800',
    'Electronics': 'bg-purple-100 text-purple-800',
    'Furniture': 'bg-amber-100 text-amber-800',
    'Stationery': 'bg-green-100 text-green-800',
    'Cleaning Supplies': 'bg-teal-100 text-teal-800',
    'Kitchen': 'bg-red-100 text-red-800',
    'Safety Equipment': 'bg-orange-100 text-orange-800',
    'IT Equipment': 'bg-indigo-100 text-indigo-800'
  };

  const icons = {
    'Office Supplies': '📎',
    'Electronics': '💻',
    'Furniture': '🪑',
    'Stationery': '✏️',
    'Cleaning Supplies': '🧹',
    'Kitchen': '🍳',
    'Safety Equipment': '🛡️',
    'IT Equipment': '🖥️'
  };

  const colorClass = colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  const icon = icons[category as keyof typeof icons] || '📦';

  return `
    <div class="w-full h-full flex flex-col items-center justify-center ${colorClass} p-4 rounded-lg">
      <div class="text-4xl mb-2">${icon}</div>
      <div class="text-center">
        <div class="font-medium text-sm">${category}</div>
        <div class="text-xs opacity-75 mt-1">${productName.substring(0, 20)}${productName.length > 20 ? '...' : ''}</div>
      </div>
    </div>
  `;
};

// Generate SVG placeholder
export const generateProductSVG = (name: string, category: string, id: number): string => {
  const colors = [
    'bg-gradient-to-br from-blue-100 to-blue-200',
    'bg-gradient-to-br from-purple-100 to-purple-200',
    'bg-gradient-to-br from-green-100 to-green-200',
    'bg-gradient-to-br from-amber-100 to-amber-200',
    'bg-gradient-to-br from-red-100 to-red-200',
    'bg-gradient-to-br from-indigo-100 to-indigo-200',
    'bg-gradient-to-br from-teal-100 to-teal-200',
    'bg-gradient-to-br from-orange-100 to-orange-200'
  ];
  
  const colorIndex = id % colors.length;
  
  return colors[colorIndex];
};

// Get category color
export const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    'Office Supplies': 'bg-blue-500',
    'Electronics': 'bg-purple-500',
    'Furniture': 'bg-amber-500',
    'Stationery': 'bg-green-500',
    'Cleaning Supplies': 'bg-teal-500',
    'Kitchen': 'bg-red-500',
    'Safety Equipment': 'bg-orange-500',
    'IT Equipment': 'bg-indigo-500'
  };
  
  return colors[category] || 'bg-gray-500';
};
