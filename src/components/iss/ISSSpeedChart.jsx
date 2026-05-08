import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import Loader from '../common/Loader';

const ISSSpeedChart = ({ speedHistory, loading }) => {
  if (loading || speedHistory.length === 0) {
    return (
      <div className="w-full h-80 bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 flex items-center justify-center">
        {loading ? <Loader size="md" /> : <p className="text-gray-600 dark:text-gray-400">Collecting speed data...</p>}
      </div>
    );
  }

  const chartData = speedHistory.map(item => ({
    time: item.time.toLocaleTimeString(),
    speed: item.speed,
  }));

  return (
    <div className="w-full bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Speed History</h3>
      
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
          <XAxis
            dataKey="time"
            stroke="#6b7280"
            className="dark:stroke-gray-500"
            tick={{ fontSize: 12 }}
          />
          <YAxis
            stroke="#6b7280"
            className="dark:stroke-gray-500"
            label={{ value: 'Speed (km/h)', angle: -90, position: 'insideLeft' }}
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #4b5563',
              borderRadius: '0.5rem',
            }}
            labelStyle={{ color: '#f3f4f6' }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="speed"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={false}
            name="Speed"
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
        <div>
          <p className="text-gray-600 dark:text-gray-400">Max Speed</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white">
            {Math.max(...speedHistory.map(h => h.speed)).toFixed(2)} km/h
          </p>
        </div>
        <div>
          <p className="text-gray-600 dark:text-gray-400">Avg Speed</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white">
            {(speedHistory.reduce((a, b) => a + b.speed, 0) / speedHistory.length).toFixed(2)} km/h
          </p>
        </div>
        <div>
          <p className="text-gray-600 dark:text-gray-400">Current</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white">
            {speedHistory[speedHistory.length - 1]?.speed.toFixed(2)} km/h
          </p>
        </div>
      </div>
    </div>
  );
};

export default ISSSpeedChart;
