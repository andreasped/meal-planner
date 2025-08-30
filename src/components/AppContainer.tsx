import React from 'react';

export const AppContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div className="flex justify-center items-center h-screen p-5">
            {children}
        </div>
    );
};
