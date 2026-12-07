import { useCallback, useEffect, useState } from 'react';
import { TrafficLightsContext } from './TrafficLightsContext.js';
import {
  listTrafficLights,
  updateTrafficLightState,
} from '../api/trafficLightsApi.js';

const CYCLE = ['red', 'yellow', 'green', 'yellow'];
const SIGNAL_TO_PHASE = { red: 0, yellow: 1, green: 2 };
const PHASE_DURATION_MS = 2000;
const F1_INTERVAL_MS = 10000;
const INITIAL_CLICKS = { red: 0, yellow: 0, green: 0 };
const MAIN_ID = 'main';

async function loadCollection() {
  const list = await listTrafficLights();
  const main = list.find((item) => item.id === MAIN_ID);

  if (!main) {
    throw new Error('На сервері немає запису main');
  }

  if (!Object.hasOwn(SIGNAL_TO_PHASE, main.currentSignal)) {
    throw new Error(`Невідомий сигнал на сервері: ${main.currentSignal}`);
  }

  return list;
}

export function TrafficLightsProvider({ children }) {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [isAutomatic, setIsAutomatic] = useState(false);
  const [clicks, setClicks] = useState(INITIAL_CLICKS);
  const [orientation, setOrientation] = useState('vertical');
  const [f1Signal, setF1Signal] = useState('stop');

  const [serverTrafficLights, setServerTrafficLights] = useState([]);
  const [loadStatus, setLoadStatus] = useState('loading');
  const [loadError, setLoadError] = useState(null);
  const [saveStatus, setSaveStatus] = useState('idle');
  const [saveError, setSaveError] = useState(null);

  const currentSignal = CYCLE[phaseIndex];
  const totalClicks = clicks.red + clicks.yellow + clicks.green;
  const serverMain = serverTrafficLights.find((item) => item.id === MAIN_ID);
  const serverSignal = serverMain ? serverMain.currentSignal : null;
  const isCarGreen = currentSignal === 'green';
  const isF1Blocked = isCarGreen;

  if (isCarGreen && f1Signal !== 'stop') {
    setF1Signal('stop');
  }

  const applyCollection = useCallback((list) => {
    const main = list.find((item) => item.id === MAIN_ID);

    setServerTrafficLights(list);
    setPhaseIndex(SIGNAL_TO_PHASE[main.currentSignal]);
    setLoadStatus('success');
  }, []);

  useEffect(() => {
    let ignore = false;

    loadCollection()
      .then((list) => {
        if (!ignore) {
          applyCollection(list);
        }
      })
      .catch((error) => {
        if (!ignore) {
          setLoadError(error.message);
          setLoadStatus('error');
        }
      });

    return () => {
      ignore = true;
    };
  }, [applyCollection]);

  const reloadTrafficLights = useCallback(async () => {
    setLoadStatus('loading');
    setLoadError(null);

    try {
      applyCollection(await loadCollection());
    } catch (error) {
      setLoadError(error.message);
      setLoadStatus('error');
    }
  }, [applyCollection]);

  useEffect(() => {
    if (!isAutomatic) {
      return;
    }

    const timerId = setInterval(() => {
      setPhaseIndex((previous) => (previous + 1) % CYCLE.length);
    }, PHASE_DURATION_MS);

    return () => clearInterval(timerId);
  }, [isAutomatic]);

  useEffect(() => {
    if (isCarGreen) {
      return;
    }

    const timerId = setInterval(() => {
      setF1Signal((previous) => (previous === 'stop' ? 'start' : 'stop'));
    }, F1_INTERVAL_MS);

    return () => clearInterval(timerId);
  }, [isCarGreen]);

  function selectSignal(color) {
    setPhaseIndex(SIGNAL_TO_PHASE[color]);
    setClicks((previous) => ({
      ...previous,
      [color]: previous[color] + 1,
    }));
  }

  function startAutomatic() {
    setIsAutomatic(true);
  }

  function stopAutomatic() {
    setIsAutomatic(false);
  }

  function toggleOrientation() {
    setOrientation((previous) =>
      previous === 'vertical' ? 'horizontal' : 'vertical'
    );
  }

  function toggleF1() {
    if (isF1Blocked) {
      return;
    }

    setF1Signal((previous) => (previous === 'stop' ? 'start' : 'stop'));
  }

  async function saveCurrentSignal() {
    if (saveStatus === 'loading') {
      return;
    }

    setSaveStatus('loading');
    setSaveError(null);

    try {
      const updated = await updateTrafficLightState(MAIN_ID, currentSignal);

      setServerTrafficLights((previous) =>
        previous.map((item) => (item.id === updated.id ? updated : item))
      );
      setSaveStatus('success');
    } catch (error) {
      setSaveError(error.message);
      setSaveStatus('error');
    }
  }

  const value = {
    currentSignal,
    clicks,
    totalClicks,
    orientation,
    isAutomatic,
    selectSignal,
    startAutomatic,
    stopAutomatic,
    toggleOrientation,
    f1Signal,
    isF1Blocked,
    toggleF1,
    serverSignal,
    loadStatus,
    loadError,
    reloadTrafficLights,
    saveStatus,
    saveError,
    saveCurrentSignal,
  };

  return (
    <TrafficLightsContext.Provider value={value}>
      {children}
    </TrafficLightsContext.Provider>
  );
}