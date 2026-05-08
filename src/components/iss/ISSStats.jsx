import React from 'react';
import { MapPin, Gauge, Clock, Navigation } from 'lucide-react';
import { formatCoordinates } from '../../utils/haversine';

const ISSStats = ({ position, locationName, locations }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Latitude */}
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
        <div className="flex items-center gap-2 mb-2">
          <Navigation className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Latitude</p>
        </div>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">
          {position?.latitude.toFixed(4)}°
        </p>
      </div>

      {/* Longitude */}
      <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Longitude</p>
        </div>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">
          {position?.longitude.toFixed(4)}°
        </p>
      </div>

      {/* Speed */}
      <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-800/30 rounded-lg p-4 border border-red-200 dark:border-red-800">
        <div className="flex items-center gap-2 mb-2">
          <Gauge className="w-5 h-5 text-red-600 dark:text-red-400" />
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Speed</p>
        </div>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">
          {position?.speed?.toFixed(2) || 0} km/h
        </p>
      </div>

      {/* Last Updated */}
      <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 rounded-lg p-4 border border-green-200 dark:border-green-800">
        <div className="flex items-center gap-2 mb-2">
          <Clock className="w-5 h-5 text-green-600 dark:text-green-400" />
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Updated</p>
        </div>
        <p className="text-lg font-bold text-gray-900 dark:text-white">
          {position?.timestamp ? position.timestamp.toLocaleTimeString() : 'N/A'}
        </p>
      </div>

      {/* Location */}
      <div className="md:col-span-2 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/30 rounded-lg p-4 border border-orange-200 dark:border-orange-800">
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="w-5 h-5 text-orange-600 dark:text-orange-400" />
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Current Location</p>
        </div>
        <p className="text-lg font-bold text-gray-900 dark:text-white mb-2">{locationName}</p>
        <p className="text-xs text-gray-600 dark:text-gray-400">
          {formatCoordinates(position?.latitude || 0, position?.longitude || 0)}
        </p>
      </div>

      {/* Tracked Positions */}
      <div className="md:col-span-2 bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Tracked Positions</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{locations?.length || 0} / 15</p>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Last positions stored for path visualization</p>
      </div>
    </div>
  );
};

export default ISSStats;
