import React from 'react';

export const AxionLogo: React.FC<React.SVGProps<SVGSVGElement>> = ({ className, ...props }) => {
  // Brand Colors - Professional Corporate Palette
  const blue = "#1E5F8A"; // Deep Corporate Blue
  const gold = "#DFAE42"; // Vibrant Gold

  const center = 50;
  
  // Geometry Configuration
  const numSpokes = 24; // Creates a clean 15-degree separation
  const numLayers = 6;  // Increased density for a fuller look
  
  const dots: React.ReactNode[] = [];

  for (let i = 0; i < numSpokes; i++) {
    const angleDegree = (i * 360) / numSpokes;
    // -90 offset aligns 0 degrees to the top (12 o'clock)
    const angleRad = (angleDegree - 90) * (Math.PI / 180); 

    // Color Logic: Alternating Quadrants for dynamic contrast
    // NE (0-90): Gold
    // SE (90-180): Blue
    // SW (180-270): Gold
    // NW (270-360): Blue
    const isGoldQuadrant = (angleDegree >= 0 && angleDegree < 90) || (angleDegree >= 180 && angleDegree < 270);
    const fillColor = isGoldQuadrant ? gold : blue;

    // Star Zone Logic:
    // Create negative space in the Top-Right (NE) quadrant to nest the star.
    // Angles 30, 45, 60 roughly cover the diagonal.
    const isStarZone = angleDegree >= 30 && angleDegree <= 60;

    for (let layer = 0; layer < numLayers; layer++) {
      // Radius distribution: 14 to 46.5
      const r = 14 + (layer * 6.5); 
      
      // Gentle spiral twist
      const twistAngleRad = angleRad + (layer * 0.04);

      const cx = center + r * Math.cos(twistAngleRad);
      const cy = center + r * Math.sin(twistAngleRad);
      
      // Progressive dot size for depth
      const rDot = 1.0 + (layer * 0.3);

      // Skip dots where the star sits (Outer layers of the star zone)
      if (isStarZone && layer >= 3) continue;

      dots.push(
        <circle 
          key={`dot-${i}-${layer}`}
          cx={cx} 
          cy={cy} 
          r={rDot} 
          fill={fillColor} 
        />
      );
    }
  }

  // 4-Point Star Geometry
  // Positioned centrally in the negative space (Top Right)
  const starCx = 75;
  const starCy = 25;
  const starSize = 9;
  const starCurve = 2.5; // Controls the sharpness of the star's incurve

  const starPath = `
    M ${starCx} ${starCy - starSize}
    Q ${starCx + starCurve} ${starCy - starCurve} ${starCx + starSize} ${starCy}
    Q ${starCx + starCurve} ${starCy + starCurve} ${starCx} ${starCy + starSize}
    Q ${starCx - starCurve} ${starCy + starCurve} ${starCx - starSize} ${starCy}
    Q ${starCx - starCurve} ${starCy - starCurve} ${starCx} ${starCy - starSize}
    Z
  `;

  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 100 100" 
      fill="none" 
      className={className} 
      {...props}
    >
      <g>
        {dots}
      </g>
      
      {/* The Star Element */}
      <path
        d={starPath}
        fill={gold}
      />
    </svg>
  );
};