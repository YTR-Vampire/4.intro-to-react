// import TraineeBadge from './trainee-badge';

// function App() {
//   // Task: define a trainees array
//   const trainees = [
//     { id: 1, name: "Yugel Tshering", vertical: "Dev" as const, cohort: 1 },
//     { id: 2, name: "Karma Wangmo", vertical: "BA" as const, cohort: 1 },
//     { id: 3, name: "Sonam Dorji", vertical: "QA" as const, cohort: 2 },
//     { id: 4, name: "Pema Loday", vertical: "Dev" as const, cohort: 1 },
//     { id: 5, name: "Tashi Pelden", vertical: "BA" as const, cohort: 2 },
//   ];

//   return (
//     <div style={{ padding: '40px' }}>
//       <h1>Trainee Badges</h1>

//       {/* Task: Use .map() to render one badge per trainee */}
//       {trainees.map((trainee) => (
//         <TraineeBadge 
//           key={trainee.id} // Task: Add a key on each badge
//           name={trainee.name} 
//           vertical={trainee.vertical} 
//           cohort={trainee.cohort} 
//         />
//       ))}
//     </div>
//   );
// }

// export default App;


// import TraineeBadge from './trainee-badge';

// function App() {
//   // Array defined with the exact names and data from the screenshot
//   const trainees = [
//     { id: 1, name: "Karma Wangchuk", vertical: "Dev" as const, cohort: 3 },
//     { id: 2, name: "Pema Choden", vertical: "BA" as const, cohort: 3 },
//     { id: 3, name: "Tashi Dorji", vertical: "QA" as const, cohort: 3 },
//     { id: 4, name: "Sonam Lhamo", vertical: "Dev" as const, cohort: 3 },
//     { id: 5, name: "Jigme Tenzin", vertical: "BA" as const, cohort: 3 },
//   ];

//   return (
//     <div style={{ padding: '40px', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
//       <h1 style={{ textAlign: 'center', fontSize: '48px', marginBottom: '40px' }}>
//         Five badges, one component
//       </h1>

//       {/* Container to create the grid layout seen in the screenshot */}
//       <div style={{ 
//         display: 'flex', 
//         flexWrap: 'wrap', 
//         gap: '20px', 
//         justifyContent: 'center',
//         maxWidth: '800px',
//         margin: '0 auto'
//       }}>
//         {trainees.map((trainee) => (
//           <TraineeBadge 
//             key={trainee.id} 
//             name={trainee.name} 
//             vertical={trainee.vertical} 
//             cohort={trainee.cohort} 
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;


// import Counter from './counter'; // Adjust the path if necessary

// function App() {
//   return (
//     <div>
//       <h1>My React App</h1>
//       <Counter /> 
//     </div>
//   );
// }

// export default App;


// import React from 'react';
// import AttendanceToggle from './AttendanceToggle'; // Matches the new filename

// function App() {
//   return (
//     <div style={{ 
//       display: 'flex', 
//       flexDirection: 'column', 
//       alignItems: 'center', 
//       padding: '50px' 
//     }}>
//       <h1>Class Registry</h1>
//       <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
//         <AttendanceToggle name="Alice" />
//         <AttendanceToggle name="Bob" />
//       </div>
//     </div>
//   );
// }

// export default App;

// import React from 'react';
// import AttendanceToggle from './AttendanceToggle';

// function App() {
//   // List of trainees
//   const trainees = ["Alice", "Bob", "Charlie", "David", "Eve"];

//   return (
//     <div style={{ 
//       fontFamily: 'sans-serif',
//       display: 'flex', 
//       flexDirection: 'column', 
//       alignItems: 'center', 
//       padding: '40px' 
//     }}>
//       <h1 style={{ color: '#1f2937', marginBottom: '30px' }}>
//         Trainee Attendance Tracker
//       </h1>
      
//       <div style={{ 
//         display: 'grid', 
//         gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', 
//         gap: '20px',
//         width: '100%',
//         maxWidth: '900px'
//       }}>
//         {/* Mapping through the array to render 5 independent toggles */}
//         {trainees.map((trainee) => (
//           <AttendanceToggle key={trainee} name={trainee} />
//         ))}
//       </div>

//       <p style={{ marginTop: '40px', color: '#6b7280', fontSize: '0.9rem' }}>
//         Note: Clicking one does not affect the others.
//       </p>
//     </div>
//   );
// }

// export default App;


// import React, { useState } from "react";

// export default function App() {
//   // 1. State: draft (string) and topics (string list)
//   const [draft, setDraft] = useState<string>("");
//   const [topics, setTopics] = useState<string[]>([]);

//   // 2. On Add: push draft into topics, clear input
//   const onAdd = () => {
//     if (draft.trim() === "") return; // Optional: prevents empty items
//     setTopics([...topics, draft]);
//     setDraft("");
//   };

//   return (
//     <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
//       <h1>Topic List</h1>
      
//       <div style={{ marginBottom: "10px" }}>
//         <input
//           type="text"
//           value={draft}
//           onChange={(e) => setDraft(e.target.value)}
//           placeholder="Enter a topic..."
//           style={{ padding: "5px", marginRight: "5px" }}
//         />
//         <button onClick={onAdd}>Add</button>
//       </div>

//       <ul>
//         {topics.map((topic, index) => (
//           <li key={index}>{topic}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// import React, { useState } from 'react';

// // 1. Put the TopicList component right here in the same file!
// const TopicList: React.FC = () => {
//   const [draft, setDraft] = useState<string>('');
//   const [topics, setTopics] = useState<string[]>([]);

//   const handleAdd = () => {
//     if (draft.trim() === '') return;
//     setTopics([...topics, draft]);
//     setDraft('');
//   };

//   return (
//     <div>
//       <input 
//         value={draft} 
//         onChange={(e) => setDraft(e.target.value)} 
//       />
//       <button onClick={handleAdd}>Add</button>
//       <ul>
//         {topics.map((t, i) => <li key={i}>{t}</li>)}
//       </ul>
//     </div>
//   );
// };

// // 2. Your main App component
// export default function App() {
//   return (
//     <div className="App">
//       <h1>My Growing List</h1>
//       <TopicList />
//     </div>
//   );
// }

// import { GMCEventsCounter } from "./gmc-events-counter";

// function App() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
//       <div className="text-center">
//         <h1 className="mb-8 text-3xl font-extrabold text-slate-800 tracking-tight">
//           Practical Activity: <span className="text-blue-600">React State</span>
//         </h1>
        
//         {/* Our beautiful counter component */}
//         <GMCEventsCounter />
        
//         <p className="mt-6 text-sm text-slate-500 italic">
//           {/* Built with React + TypeScript + Tailwind */}
//         </p>
//       </div>
//     </div>
//   );
// }

// export default App;

// import { PostsList } from "./post";

// function App() {
//   return (
//     <div className="min-h-screen bg-gray-100 p-4">
//       <h1 className="mb-6 text-3xl font-bold text-gray-800">Posts</h1>
//       <PostsList />
//     </div>
//   );
// }

// export default App;

import React, { useState, useEffect } from 'react';
import { PostsList } from "./post";

/**
 * BEAUTIFICATION STYLES
 * You can move these to an App.css file later!
 */
const styles = `
  .app-wrapper {
    min-height: 100vh;
    background-color: #f0f4f8;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #1a202c;
    margin: 0;
    padding: 40px 20px;
    display: flex;
    justify-content: center;
  }

  .app-container {
    width: 100%;
    max-width: 800px;
  }

  .header {
    margin-bottom: 32px;
    text-align: left;
  }

  .title {
    color: #2563eb; /* Vibrant Blue */
    font-size: 3rem;
    font-weight: 800;
    margin: 0;
    letter-spacing: -0.025em;
  }

  .subtitle {
    color: #64748b;
    font-size: 1.1rem;
    margin-top: 8px;
  }

  .main-card {
    background: white;
    border-radius: 16px;
    padding: 32px;
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  /* LOADING SPINNER ANIMATION */
  .loader-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 60px 0;
  }

  .spinner {
    width: 48px;
    height: 48px;
    border: 5px solid #e2e8f0;
    border-top: 5px solid #2563eb;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  .loader-text {
    margin-top: 16px;
    color: #475569;
    font-weight: 600;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }
`;

const App: React.FC = () => {
  // Simple state to simulate loading for this demo
  // In a real app, your PostsList likely handles its own loading state.
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <style>{styles}</style>
      <div className="app-wrapper">
        <div className="app-container">
          <header className="header">
            <h1 className="title">Posts</h1>
            <p className="subtitle">Discover new stories and technical insights.</p>
          </header>

          <main className="main-card">
            {loading ? (
              <div className="loader-wrapper">
                <div className="spinner"></div>
                <p className="loader-text">Processing</p>
              </div>
            ) : (
              <PostsList />
            )}
          </main>
        </div>
      </div>
    </>
  );
};

export default App;