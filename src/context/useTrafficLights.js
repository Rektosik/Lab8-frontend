import { useContext } from 'react';
import { TrafficLightsContext } from './TrafficLightsContext.js';

export function useTrafficLights() {
  const context = useContext(TrafficLightsContext);

  if (context === null) {
    throw new Error('useTrafficLights має використовуватися всередині TrafficLightsProvider');
  }

  return context;
}