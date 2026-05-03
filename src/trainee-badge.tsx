// import React from 'react';

// // Exact type from the screenshot "Component Contract"
// type TraineeBadgeProps = {
//   name: string;
//   vertical: "Dev" | "BA" | "QA";
//   cohort: number;
// };

// const TraineeBadge = ({ name, vertical, cohort }: TraineeBadgeProps) => {
//   return (
//     <div style={{ marginBottom: '20px', fontFamily: 'sans-serif' }}>
//       {/* Render: vertical (eyebrow) */}
//       <div style={{ fontSize: '12px', textTransform: 'uppercase', color: 'gray' }}>
//         {vertical}
//       </div>

//       {/* Render: name (bold) */}
//       <div style={{ fontWeight: 'bold', fontSize: '18px' }}>
//         {name}
//       </div>

//       {/* Render: cohort (small) */}
//       <small style={{ display: 'block' }}>
//         Cohort {cohort}
//       </small>
//     </div>
//   );
// };

// export default TraineeBadge;



import React from 'react';

// Exact type from the "Component Contract"
type TraineeBadgeProps = {
  name: string;
  vertical: "Dev" | "BA" | "QA";
  cohort: number;
};

const TraineeBadge = ({ name, vertical, cohort }: TraineeBadgeProps) => {
  return (
    <div style={{
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      padding: '15px',
      minWidth: '200px',
      backgroundColor: '#fff',
      fontFamily: 'sans-serif',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
    }}>
      {/* name (bold) */}
      <div style={{ fontWeight: 'bold', fontSize: '16px', color: '#000' }}>
        {name}
      </div>

      {/* vertical (eyebrow) */}
      <div style={{ fontSize: '12px', color: '#007bff', fontWeight: '500', marginTop: '4px' }}>
        {vertical.toUpperCase()}
      </div>

      {/* cohort (small) */}
      <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
        Cohort {cohort}
      </div>
    </div>
  );
};

export default TraineeBadge;