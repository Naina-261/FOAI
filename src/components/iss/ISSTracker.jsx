import React from 'react';
import ISSMap from './ISSMap';
import ISSStats from './ISSStats';
import PeopleInSpace from './PeopleInSpace';
import ISSSpeedChart from './ISSSpeedChart';
import RefreshButton from '../common/RefreshButton';
import ErrorMessage from '../common/ErrorMessage';

const ISSTracker = ({ issData }) => {
  const { position, locations, speedHistory, astronauts, loading, error, locationName, refresh } = issData;

  return (
    <div className="space-y-6">
      {/* Header with refresh button */}
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">ISS Live Tracker</h2>
        <RefreshButton onClick={refresh} loading={loading} />
      </div>

      {/* Error message */}
      {error && <ErrorMessage message={error} onRetry={refresh} />}

      {/* Map section */}
      <div className="h-96 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 shadow-lg">
        <ISSMap position={position} locations={locations} />
      </div>

      {/* Stats grid */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Current Position</h3>
        <ISSStats position={position} locationName={locationName} locations={locations} />
      </div>

      {/* Charts and astronauts grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Speed Chart */}
        <div>
          <ISSSpeedChart speedHistory={speedHistory} loading={loading} />
        </div>

        {/* People in Space */}
        <div>
          <PeopleInSpace astronauts={astronauts} loading={loading} error={error} />
        </div>
      </div>
    </div>
  );
};

export default ISSTracker;
