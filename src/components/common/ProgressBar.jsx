// src/components/common/ProgressBar.jsx
const ProgressBar = ({ progress }) => {
  // Ensure progress is between 0 and 100
  const validProgress = Math.min(100, Math.max(0, progress));

  return (
    <div className="w-full">
      <div className="mb-1 flex justify-between text-xs font-medium text-gray-500">
        <span>Progress</span>
        <span>{Math.round(validProgress)}%</span>
      </div>
      <div className="h-2.5 w-full rounded-full bg-gray-200">
        <div 
          className="h-2.5 rounded-full bg-blue-600 transition-all duration-500" 
          style={{ width: `${validProgress}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;