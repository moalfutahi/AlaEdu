import React from 'react';

const GeometricBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated Geometric Shapes */}
      <div className="geometric-shape shape-1">
        <div className="shape-body bg-gradient-to-br from-navy-400/20 to-gold-500/20 dark:from-navy-600/30 dark:to-gold-700/30"></div>
      </div>
      <div className="geometric-shape shape-2">
        <div className="shape-body bg-gradient-to-br from-gold-400/20 to-navy-500/20 dark:from-gold-600/30 dark:to-navy-700/30"></div>
      </div>
      <div className="geometric-shape shape-3">
        <div className="shape-body bg-gradient-to-br from-navy-400/20 to-indigo-500/20 dark:from-navy-600/30 dark:to-indigo-700/30"></div>
      </div>
      <div className="geometric-shape shape-4">
        <div className="shape-body bg-gradient-to-br from-gold-400/20 to-amber-500/20 dark:from-gold-600/30 dark:to-amber-700/30"></div>
      </div>
      <div className="geometric-shape shape-5">
        <div className="shape-body bg-gradient-to-br from-navy-400/20 to-blue-500/20 dark:from-navy-600/30 dark:to-blue-700/30"></div>
      </div>
      <div className="geometric-shape shape-6">
        <div className="shape-body bg-gradient-to-br from-gold-400/20 to-navy-600/20 dark:from-gold-600/30 dark:to-navy-800/30"></div>
      </div>
      
      {/* Floating Particles */}
      <div className="floating-particles">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
              background: i % 2 === 0 
                ? 'linear-gradient(45deg, rgba(51, 88, 163, 0.6), rgba(26, 44, 82, 0.6))' 
                : 'linear-gradient(45deg, rgba(241, 196, 15, 0.6), rgba(193, 157, 12, 0.6))'
            }}
          />
        ))}
      </div>
      
      {/* Gradient Orbs */}
      <div className="gradient-orb orb-1" style={{
        background: 'linear-gradient(135deg, rgba(51, 88, 163, 0.3) 0%, rgba(26, 44, 82, 0.3) 100%)'
      }}></div>
      <div className="gradient-orb orb-2" style={{
        background: 'linear-gradient(135deg, rgba(241, 196, 15, 0.3) 0%, rgba(193, 157, 12, 0.3) 100%)'
      }}></div>
      <div className="gradient-orb orb-3" style={{
        background: 'linear-gradient(135deg, rgba(51, 88, 163, 0.2) 0%, rgba(241, 196, 15, 0.2) 100%)'
      }}></div>
    </div>
  );
};

export default GeometricBackground;