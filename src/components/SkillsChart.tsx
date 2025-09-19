import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface SkillsChartProps {
  data: { [key: string]: number };
}

const SkillsChart: React.FC<SkillsChartProps> = ({ data }) => {
  const chartData = Object.entries(data).map(([skill, level]) => ({
    skill,
    level,
    color: level >= 80 ? '#10B981' : level >= 60 ? '#F59E0B' : '#EF4444'
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900">{label}</p>
          <p className="text-blue-600">
            Proficiency: {payload[0].value}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 60,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="skill" 
            angle={-45}
            textAnchor="end"
            height={80}
            fontSize={12}
            stroke="#6b7280"
          />
          <YAxis 
            domain={[0, 100]}
            fontSize={12}
            stroke="#6b7280"
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="level" radius={[4, 4, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SkillsChart;