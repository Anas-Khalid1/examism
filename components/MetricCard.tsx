
import React from 'react';

interface MetricCardProps {
  label: string;
  value: string;
  icon?: React.ReactNode;
  bgColor?: string;
  iconColor?: string;
  isCompact?: boolean;
  accentColor?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ 
  label, 
  value, 
  icon, 
  bgColor = 'bg-white', 
  iconColor = 'text-indigo-600',
  isCompact = false,
  accentColor = 'border-l-indigo-500'
}) => {
  if (isCompact) {
    return (
      <div className={`p-4 rounded-xl border border-gray-100 ${bgColor} flex flex-col gap-1 shadow-sm`}>
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</span>
        <span className="text-lg font-bold text-gray-900">{value}</span>
      </div>
    );
  }

  return (
    <div className={`p-5 rounded-xl border border-gray-100 ${bgColor} flex items-center justify-between shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow duration-200 border-l-4 ${accentColor}`}>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</span>
        <span className="text-xl font-bold text-gray-900">{value}</span>
      </div>
      {icon && (
        <div className={`p-2.5 rounded-lg ${iconColor.replace('text-', 'bg-').replace('600', '50')} ${iconColor}`}>
          {icon}
        </div>
      )}
    </div>
  );
};

export default MetricCard;
