import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from "recharts";

export default function DieselBarChart({ data, threshold }) {
  const maxVal = data.length > 0 ? Math.max(...data.map(d => d.diesel)) : 0;

  return (
    <div className="h-[300px] w-full">
      <h3 className="text-md font-medium mb-2 text-slate-400 text-center uppercase tracking-wider">Monthly Diesel Consumption(L)</h3>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="generator" interval={0} tick={{fontSize: 11, fill: '#64748b'}} />
          <YAxis tick={{fontSize: 11, fill: '#64748b'}} />

          <Tooltip cursor={{fill: '#1e293b'}} />

          <ReferenceLine y={threshold} stroke="#ef4444" strokeDasharray="3 3" />
          <Bar dataKey="diesel">

            {data.map((entry, index) => {
              let color = "#00C49F"; // Normal green
              if (entry.diesel > threshold) color = "#ef4444"; // Anomaly
              else if (entry.diesel === maxVal) color = "#f97316"; // Peak
              return <Cell key={index} fill={color} />;
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}