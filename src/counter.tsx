// // counter.tsx
// import React, { useState } from 'react';

// const Counter: React.FC = () => {
//   // State: count (number, starts at 0)
//   const [count, setCount] = useState<number>(0);

//   return (
//     <div style={{ textAlign: 'center', marginTop: '50px' }}>
//       {/* Show the current count above the buttons */}
//       <h1>Count: {count}</h1>

//       {/* Three buttons: + 1, - 1, Reset */}
//       <button onClick={() => setCount(count + 1)}>+ 1</button>
//       <button onClick={() => setCount(count - 1)} style={{ margin: '0 10px' }}>- 1</button>
//       <button onClick={() => setCount(0)}>Reset</button>
//     </div>
//   );
// };

// export default Counter;


// counter.tsx (With Stretch Goals)
import React, { useState } from 'react';

const Counter: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  // Stretch: Show different colour when count > 10
  const textStyle = {
    color: count > 10 ? 'orange' : 'blue'
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1 style={textStyle}>Count: {count}</h1>

      {/* Standard buttons */}
      <button onClick={() => setCount(count + 1)}>+ 1</button>
      
      {/* Stretch: Disable the - 1 button when count === 0 */}
      <button 
        onClick={() => setCount(count - 1)} 
        disabled={count === 0}
        style={{ margin: '0 10px' }}
      >
        - 1
      </button>

      <button onClick={() => setCount(0)}>Reset</button>

      {/* Stretch: Add a "+ 5" button */}
      <button 
        onClick={() => setCount(count + 5)} 
        style={{ marginLeft: '10px' }}
      >
        + 5
      </button>
    </div>
  );
};

export default Counter;