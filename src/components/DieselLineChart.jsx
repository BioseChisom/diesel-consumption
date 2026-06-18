import React from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";

const DieselLineChart = ({ data }) => {
  const colors = [
    "#2DD4BF", "#F97316", "#EF4444", "#3B82F6", "#A855F7", 
    "#EC4899", "#06B6D4", "#84CC16", "#EAB308", "#6366F1",
    "#D946EF", "#F43F5E", "#10B981", "#64748B"
  ];

  const genNumbers = Array.from({ length: 14 }, (_, i) => i + 1);

  return (
    <div className="h-[450px] w-full p-2">
      <h2 className="text-center mb-6 font-bold text-slate-300">
        Daily Diesel Consumption Trends
      </h2>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis 
            dataKey="day" 
            stroke="#94a3b8" 
            fontSize={12}
            tickMargin={10}
          />
          <YAxis stroke="#94a3b8" fontSize={12} label={{ value: 'Liters', angle: -90, position: 'insideLeft', fill: '#94a3b8' }} />
          <Tooltip 
            contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155", borderRadius: "8px" }}
            itemStyle={{ fontSize: "12px" }}
          />
          <Legend iconType="circle" wrapperStyle={{ paddingTop: "20px" }} />
          
          {genNumbers.map((num, index) => (
            <Line
              key={`G${num}`}
              type="monotone"
              dataKey={`g${num}`} 
              name={`G${num}`}
              stroke={colors[index]}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 6 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DieselLineChart;