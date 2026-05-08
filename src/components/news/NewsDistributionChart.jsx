import React, { useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const COLORS = [
  '#3b82f6',
  '#ef4444',
  '#10b981',
  '#f59e0b',
  '#8b5cf6',
  '#ec4899',
  '#06b6d4',
  '#14b8a6',
];

const NewsDistributionChart = ({ news, onSourceFilter }) => {
  const [selectedSource, setSelectedSource] = useState(null);

  // Get distribution by source
  const distribution = {};
  news.forEach(article => {
    const source = article.source_id || 'Unknown';
    distribution[source] = (distribution[source] || 0) + 1;
  });

  const chartData = Object.entries(distribution).map(([source, count]) => ({
    name: source,
    value: count,
  }));

  const handlePieClick = (data) => {
    setSelectedSource(data.name);
    onSourceFilter(data.name);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Articles by Source</h3>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ${value}`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            onClick={(_, index) => handlePieClick(chartData[index])}
            cursor="pointer"
          >
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
                opacity={selectedSource === entry.name ? 1 : 0.8}
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #4b5563',
              borderRadius: '0.5rem',
              color: '#f3f4f6',
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>

      <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
        <p>Click on a slice to filter articles by source</p>
      </div>
    </div>
  );
};

export default NewsDistributionChart;
