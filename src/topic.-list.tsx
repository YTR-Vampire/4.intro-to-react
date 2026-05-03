import React, { useState } from 'react';

const TopicList: React.FC = () => {
  // State for the input field
  const [draft, setDraft] = useState<string>('');
  
  // State for the list of items
  const [topics, setTopics] = useState<string[]>([]);

  const handleAdd = () => {
    // Watch out: Don't add empty strings
    if (draft.trim() === '') return;

    // Watch out: Don't use .push(). Create a new array using the spread operator.
    setTopics([...topics, draft]);
    
    // Clear input after adding
    setDraft('');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px' }}>
      <h2>Topic List</h2>
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          value={draft}
          placeholder="Enter a topic..."
          onChange={(e) => setDraft(e.target.value)}
        />
        <button onClick={handleAdd}>Add Topic</button>
      </div>

      <ul>
        {topics.map((topic, index) => (
          // Watch out: Use a key on each <li>
          <li key={index}>{topic}</li>
        ))}
      </ul>
    </div>
  );
};

export default TopicList;