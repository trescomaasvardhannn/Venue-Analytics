import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import './RevenueChart.css';

const RevenueChart = ({ data }) => {
  const chartData = data.map(item => ({
    name: item.venue_name,
    revenue: parseFloat(item.revenue)
  }));

  return (
    <div className="revenue-chart-container">
      <ResponsiveContainer width="100%" height={450}>
        <BarChart
          data={chartData}
          margin={{ top: 30, right: 40, left: 20, bottom: 80 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis 
            dataKey="name" 
            angle={-45}
            textAnchor="end"
            height={120}
            interval={0}
            tick={{ fill: '#1a202c', fontSize: 13, fontWeight: 600 }}
            stroke="#cbd5e0"
          />
          <YAxis 
            tick={{ fill: '#1a202c', fontSize: 13, fontWeight: 600 }}
            stroke="#cbd5e0"
          />
          <Tooltip 
            formatter={(value) => [`₹${parseFloat(value).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 'Revenue']}
            contentStyle={{ 
              backgroundColor: '#ffffff', 
              border: '2px solid #667eea',
              borderRadius: '12px',
              padding: '12px',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)'
            }}
            labelStyle={{ color: '#667eea', fontWeight: 700, marginBottom: '8px', fontSize: '14px' }}
            itemStyle={{ color: '#1a202c', fontWeight: 600, fontSize: '14px' }}
          />
          <Legend 
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="square"
          />
          <Bar 
            dataKey="revenue" 
            fill="#667eea"
            name="Revenue (₹)"
            radius={[8, 8, 0, 0]}
            animationDuration={1500}
            animationEasing="ease-out"
            stroke="#764ba2"
            strokeWidth={2}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueChart;

