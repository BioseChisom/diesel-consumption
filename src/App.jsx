import React, { useEffect, useState } from "react";
import DieselBarChart from "./components/DieselBarChart";
import CostBarChart from "./components/CostBarChart";
import DieselLineChart from "./components/DieselLineChart";
import CostLineChart from "./components/CostLineChart";
import CostPieChart from "./components/CostPieChart";

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxJceJ5wDdg3Wg-UqKp-2RkR53UK8HsQ1ak4ChzkPGVsURnb4rLAnrYHpJZ4l605H6tHw/exec";

const Legend = () => (
  <div className="flex flex-wrap justify-center gap-6 mb-8 bg-slate-800 p-4 rounded-xl border border-slate-700">
    <div className="flex items-center gap-2">
      <div className="w-4 h-4 rounded-full bg-[#00C49F]"></div>
      <span className="text-sm">Normal Usage</span>
    </div>
    <div className="flex items-center gap-2">
      <div className="w-4 h-4 rounded-full bg-[#f97316]"></div>
      <span className="text-sm">Peak Period (Max)</span>
    </div>
    <div className="flex items-center gap-2">
      <div className="w-4 h-4 rounded-full bg-[#ef4444]"></div>
      <span className="text-sm">Anomaly (Greater than 5% of Avg)</span>
    </div>
  </div>
);

const App = () => {
  const [dailyData, setDailyData] = useState([]);
  const [summaryData, setSummaryData] = useState([]);
  const [stats, setStats] = useState({ dieselThreshold: 0, costThreshold: 0 });

 const fetchData = async () => {
    try {
      // 1. Fetch the data from your Script URL
      const response = await fetch(SCRIPT_URL);
      const masterPackage = await response.json();

      console.log("Raw Data Received:", masterPackage);

      // 2. THIS IS WHERE THE CODE GOES (Cleaning the Daily Data)
      const cleanedDaily = masterPackage.daily.map((row) => {
        const newRow = { 
          day: row.days || row.day 
        };

        for (let i = 1; i <= 14; i++) {
          const key = `g${i}`;
          // This version is "extra strong" - it removes spaces and non-numeric characters
          const rawValue = row[key] ? row[key].toString().replace(/[^0-9.]/g, '') : "0";
          newRow[key] = parseFloat(rawValue) || 0;
        }
        return newRow;
      }).filter(row => row.day);

      // 3. Process the Summary Data (for your Bar/Pie charts)
      const cleanedSummary = masterPackage.summary.map((row) => ({
        generator: row.generators || row.generator,
        diesel: parseFloat(row["total_monthly_diesel_consumed(l)"]),
        cost: parseFloat(row["total_monthly_cost($)"]),
      })).filter(row => row.generator);

      // 4. Update your React states so the screen refreshes
      setDailyData(cleanedDaily);
      setSummaryData(cleanedSummary);

      // 5. Update your stats/thresholds
      if (cleanedSummary.length > 0) {
        const avgD = cleanedSummary.reduce((a, b) => a + b.diesel, 0) / cleanedSummary.length;
        const avgC = cleanedSummary.reduce((a, b) => a + b.cost, 0) / cleanedSummary.length;
        setStats({
          dieselThreshold: avgD * 1.05,
          costThreshold: avgC * 1.05
        });
      }

    } catch (error) {
      console.error("Error fetching or cleaning data:", error);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-teal-400">
        Generator Performance Dashboard
      </h1>
  <Legend />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
      
        {/* Full-width Line Chart for Daily Trends */}
        <div className="lg:col-span-3 bg-slate-900 p-5 rounded-2xl border border-slate-700 shadow-xl">
          <DieselLineChart data={dailyData} />
        </div>

        {/* Summary Charts use summaryData */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-700">
          <DieselBarChart data={summaryData} threshold={stats.dieselThreshold} />
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-700">
          <CostBarChart data={summaryData} threshold={stats.costThreshold} />
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-700">
          <CostPieChart data={summaryData} />
        </div>
      </div>
    </div>
  );
};

export default App;