import './Counter.css'
import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);
    const [history, setHistory] = useState([]);  

    const counterController = (mode) => {
        let newCount;

        if (mode === 'increment') newCount = count + 1;
        else if (mode === 'decrement') {
            if (count === 0) return;  
            newCount = count - 1;
        }
        else newCount = 0;
        setCount(newCount);
        setHistory(prev => [
            { Previous: count, Current: newCount, mode },
            ...prev
        ]);
    }

    return (
        <div className='wrapper'>
            <h2>COUNTER</h2>

            <p>Count: {count}</p>

            <div className='buttons'>
                <button onClick={() => counterController('increment')}>
                    Increment
                </button>
                <button onClick={() => counterController('decrement')}>
                    Decrement
                </button>
                <button onClick={() => counterController('reset')}>
                    Reset
                </button>
            </div>

            {history.length > 0 && (
                <div className='history'>
                    <h3>History</h3>
                    <ul>
                        {history.map((entry, index) => (
                            <li key={index}>
                                {`${entry.Previous} → ${entry.Current} : ${entry.mode}`}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}

export default Counter;