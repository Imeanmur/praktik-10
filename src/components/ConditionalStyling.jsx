import React, { useState } from 'react';

function ConditionalStyling() {
    const [status, setStatus] = useState('idle');
    const [isActive, setIsActive] = useState(false);

    //Conditional classes dengan template literals
    const getStatusClass = () => {
        const baseClass = "px-4 py-2 rounded font-semibold transition-colors mr-2";

        switch (status) {
            case 'success':
                return `${baseClass} bg-green-500 text-white`;
            case 'error':
                return `${baseClass} bg-red-500 text-white`;
            case 'loading':
                return `${baseClass} bg-yellow-500 text-white`;
            default:
                return `${baseClass} bg-gray-500 text-white`;
        }
    };

    // Conditional inline styles
    const getBoxStyle = () => ({
        padding: '15px',
        borderRadius: '6px',
        backgroundColor: isActive ? '#d4edda' : '#f8f9fa',
        border: isActive ? '2px solid #28a745' : '1px solid #dee2e6',
        transition: 'all 0.3s ease',
        cursor: 'pointer'
    });

    return (
        <div className="space-y-4">
            <div>
                <h3 className="text-lg font-semibold mb-2">Status Buttons:</h3>
                <button
                    className={getStatusClass()}
                    onClick={() => setStatus('success')}
                >
                    Success
                </button>
                <button
                    className={getStatusClass()}
                    onClick={() => setStatus('error')}
                >
                    Error
                </button>
                <button
                    className={getStatusClass()}
                    onClick={() => setStatus('loading')}
                >
                    Loading
                </button>
            </div>

            <div>
                <h3 className="text-lg font-semibold mb-2">Toggle Box:</h3>
                <div
                    style={getBoxStyle()}
                    onClick={() => setIsActive(!isActive)}
                >
                    <p>Click me to toggle active state</p>
                    <p>Current: {isActive ? ' Active' : ' Inactive'}</p>
                </div>
            </div>
        </div>
    );
}

export default ConditionalStyling;