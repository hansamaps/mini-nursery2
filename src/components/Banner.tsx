import React from 'react';

interface BannerProps {
  children: React.ReactNode;
}

const Banner: React.FC<BannerProps> = ({ children }) => {
  return (
    <div className="bg-light border rounded p-4 mb-4 text-center">
      {children}
    </div>
  );
};

export default Banner;