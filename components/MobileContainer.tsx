import React from 'react';

interface MobileContainerProps {
    children: React.ReactNode;
}

export const MobileContainer: React.FC<MobileContainerProps> = ({ children }) => {
    return (
        <div className="min-h-screen w-full bg-slate-950 flex items-center justify-center p-0 md:p-4">
            <div className="w-full h-dvh md:h-[844px] md:w-[390px] bg-black text-white overflow-hidden relative shadow-2xl md:rounded-3xl border-slate-800 md:border flex flex-col font-sans">
                {children}
            </div>
        </div>
    );
};
