import React, { useRef, useEffect } from 'react';
import Globe, { GlobeMethods } from 'react-globe.gl';

export default function Globe3D() {
  const globeEl = useRef<GlobeMethods | null>(null);

  useEffect(() => {
    const globe = globeEl.current;
    if (globe) {
      globe.pointOfView({ lat: 20, lng: 30, altitude: 2 });
    }
  }, []);

  return (
    <Globe
      ref={globeEl}
      globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
      bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
      backgroundColor="rgba(0,0,0,0)"
      animateIn={true}
    />
  );
}
