import React, { useState } from 'react';

// Parent Component (όπως το Game)
const Parent = () => {
    const [message, setMessage] = useState('Κανένα κλικ ακόμα');

    // Callback function που περνάει στο Child ως prop
    const handleChildClick = (childData) => {
        setMessage(`Το παιδί είπε: ${childData}`);
    };

    return (
        <div>
            <h1>Parent Component</h1>
            <p>Μήνυμα από το παιδί: {message}</p>
            {/* Περνάει το callback ως prop στο Child */}
            <Child onButtonClick={handleChildClick} />
        </div>
    );
};

// Child Component (όπως το Board ή Cell)
const Child = (props) => {  // Χρησιμοποιεί props αντί για destructuring
    const sendDataToParent = () => {
        // Χρησιμοποιεί το props.onButtonClick για να στείλει δεδομένα πίσω
        props.onButtonClick('Γεια από το παιδί!');
    };

    return (
        <div>
            <h2>Child Component</h2>
            <button onClick={sendDataToParent}>Κάνε κλικ για να στείλεις μήνυμα στο Parent</button>
        </div>
    );
};

export default Parent;