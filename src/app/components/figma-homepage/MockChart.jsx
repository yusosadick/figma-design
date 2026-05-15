import React from 'react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

const mockData = [
  { value: 100 },
  { value: 110 },
  { value: 105 },
  { value: 125 },
  { value: 115 },
  { value: 140 },
  { value: 135 },
  { value: 160 },
  { value: 150 },
  { value: 180 },
];

export function MockChart({ variant = 'hero' }) {
  return (
    <div className="w-full h-full flex items-end justify-center pointer-events-none">
      <ResponsiveContainer width="100%" height={variant === 'phone' ? '50%' : '100%'}>
        <AreaChart data={mockData}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3CC8A9" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3CC8A9" stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke="#3CC8A9" 
            strokeWidth={3} 
            fillOpacity={1} 
            fill="url(#colorValue)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
