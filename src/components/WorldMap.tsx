import React, { useState } from 'react';
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps';
import { Battle } from '../types';

const geoUrl = "https://unpkg.com/world-atlas@2.0.2/countries-110m.json";

interface WorldMapProps {
  battles: Battle[];
  onMarkerClick: (battleId: string) => void;
}

export const WorldMap: React.FC<WorldMapProps> = ({ battles, onMarkerClick }) => {
  return (
    <div className="w-full h-full min-h-[400px] md:min-h-[600px] bg-black/40 backdrop-blur-lg rounded-lg border border-white/5 relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#3d0a0a_0%,transparent_60%)] opacity-20 pointer-events-none" />
      
      <div className="absolute top-6 left-6 z-10 pointer-events-none">
        <h3 className="text-[#d4af37] text-xs font-serif italic uppercase tracking-wider mb-1">Στρατηγικος Χαρτης</h3>
        <p className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-bold">Παγκοσμιο Θεατρο Πολεμου</p>
      </div>

      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 140,
        }}
        width={800}
        height={500}
        style={{
          width: "100%",
          height: "100%",
        }}
      >
        <ZoomableGroup center={[15, 35]} zoom={2.5} minZoom={1} maxZoom={8}>
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#111111"
                  stroke="#333333"
                  strokeWidth={0.5}
                  style={{
                    default: { outline: "none" },
                    hover: { fill: "#1a1a1a", outline: "none" },
                    pressed: { outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>
          {battles.filter(b => b.mapCoordinates).map((battle) => {
            const [lat, lng] = battle.mapCoordinates!;
            return (
              <Marker key={battle.id} coordinates={[lng, lat]} onClick={() => onMarkerClick(battle.id)}>
                <g className="cursor-pointer group">
                  <circle r={2.5} fill="#d4af37" className="transition-all group-hover:fill-red-500" />
                  <circle r={6} fill="#d4af37" opacity={0.3} className="animate-ping" />
                  <text
                    textAnchor="middle"
                    y={-6}
                    style={{ fontFamily: 'var(--font-sans)', fill: '#fff', fontSize: '6px', fontWeight: 'bold' }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none drop-shadow-md"
                  >
                    {battle.name}
                  </text>
                </g>
              </Marker>
            );
          })}
        </ZoomableGroup>
      </ComposableMap>
    </div>
  );
};
