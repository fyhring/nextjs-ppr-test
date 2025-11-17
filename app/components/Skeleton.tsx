export default function({ className }: { className?: string; }) {
  // Base classes for the skeleton appearance
  const baseClasses = 'bg-blue-300 rounded-sm animate-pulse mb-1';

  // Combine base classes with any custom classes passed in
  const combinedClasses = `${baseClasses} ${className || ''}`;

  return (
    <div className={combinedClasses}>
      {/* Add an invisible element inside. This helps with accessibility 
        (screen readers will say "Loading...") and can prevent 
        the div from collapsing in some edge cases.
      */}
      <span className="invisible">Loading...</span>
    </div>
  );
};
