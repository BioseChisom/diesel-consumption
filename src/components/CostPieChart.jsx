import React from "react";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer
} from "recharts";

const COLORS = ['#0088FE','#00C49F','#FFBB28','#FF8042','#A28EFF','#FF6B6B','#6BCB77','#FFD93D','#4D96FF','#FF6F91',
    '#845EC2','#2C73D2','#F9F871','#FF9671','#008080'];

export default function CostPieChart({ data }) {
  return (
    <div>
      <h2 className="text-md font-medium mb-2 text-slate-400 text-center uppercase tracking-wider">Monthly Cost Share per Generator($)</h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="cost"
            nameKey="generator"
            outerRadius={110}
            label
          >
               {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}