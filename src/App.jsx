// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App

import React, { useEffect, useState } from 'react';
import Papa from 'papaparse';

const App = () => {
  const [dieselData, setDieselData] = useState([]);
  const [kpi, setKpi] = useState([]);

  const csvFilePath = "/diesel_consumption.csv";

  useEffect(() => {
    Papa.parse(csvFilePath, {
      header: true,
      download: true,

      complete: function (results) {
        const rows = results.data;

        const kpiRows = rows.filter(
          row => row.KPI && row.KPI.trim() !== "" && row.VALUE
        );

        const dieselRows = rows.filter(
          row =>
            row.Timestamp &&
            row.Generator &&
            row.Timestamp.trim() !== "" &&
            row.Generator.trim() !== ""
        );

        setKpi(
          kpiRows.map(row => ({
            name: row.KPI,
            value: parseFloat(row.VALUE)
          }))
        );

        setDieselData(
          dieselRows.map(row => ({
            Timestamp: row.Timestamp,
            generator: row.Generator,
            diesel: parseFloat(row.Diesel_Consumed),
            hours: parseFloat(row.Hours_operated)
          }))
        );
      }
    });
  }, []);

  return (
    <div className=''>
      <h1 className='text-3xl flex items-center justify-center font-bold p-6'>DIESEL CONSUMPTION</h1>

      <div className='grid grid-cols-2 md:grid-cols-4 gap-4 my-6 justify-center text-center'>
<h1 className="text-2xl text-black">Chisom Biose</h1>
       {/* <p>KPI count: {kpi.length}</p>
      <p>Diesel count: {dieselData.length}</p>  
      grid grid-cols-2 md:grid-cols-4 gap-4 my-6
      bg-white shadow-lg rounded-xl p-4
      text-gray-500 text-sm
      text-2xl font-bold text-blue-600
      */}

      {kpi.map((item, index) => (
        <div key={index} className='bg-white shadow-lg rounded-xl p-4'>
          <h2 className='text-gray-500 text-sm'>{item.name}</h2>
          <p className='text-2xl font-bold text-blue-600'>{item.value}</p>
        </div>
      ))}
      </div>
    </div>
  );
};

export default App;