import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceArea } from "recharts";

export default function CostLineChart({ data, threshold }) {
  return (
    <div className="h-[300px] w-full">
      <h3 className="text-md font-medium mb-2 text-slate-400 text-center uppercase tracking-wider ">Monthly Cost Trend($)</h3>
      
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="generator" interval={0} tick={{fontSize: 11, fill: '#64748b'}} />
          <YAxis tick={{fontSize: 11, fill: '#64748b'}} />
          <Tooltip />
          <ReferenceArea y1={threshold} fill="#ef4444" fillOpacity={0.1} />
          <Line 
            type="monotone" 
            dataKey="cost" 
            stroke="#f97316" 
            strokeWidth={2}
            dot={(props) => {
              const { cx, cy, payload } = props;
              const isAnomaly = payload.cost > threshold;
              return <circle cx={cx} cy={cy} r={isAnomaly ? 5 : 3} fill={isAnomaly ? "#ef4444" : "#f97316"} stroke="none" />;
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}