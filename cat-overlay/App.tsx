import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import DraggableCat from './src/components/DraggableCat';
import ControlPanel from './src/components/ControlPanel';
import { CatState } from './src/types';
import { STATE_DURATIONS, STATE_ORDER } from './src/sprites';

export default function App() {
  const [isOn, setIsOn] = useState(true);
  const [catState, setCatState] = useState<CatState>('sit');
  const autoTransitionRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-transition between states when cat is "on"
  useEffect(() => {
    if (!isOn) return;

    const scheduleNext = () => {
      const duration = STATE_DURATIONS[catState] ?? 10000;
      autoTransitionRef.current = setTimeout(() => {
        setCatState((current) => {
          const idx = STATE_ORDER.indexOf(current);
          const nextIdx = (idx + 1) % STATE_ORDER.length;
          return STATE_ORDER[nextIdx] as CatState;
        });
      }, duration);
    };

    scheduleNext();
    return () => {
      if (autoTransitionRef.current) clearTimeout(autoTransitionRef.current);
    };
  }, [catState, isOn]);

  const handleToggle = (val: boolean) => {
    setIsOn(val);
    if (!val && autoTransitionRef.current) {
      clearTimeout(autoTransitionRef.current);
    }
  };

  const handleStateChange = (state: CatState) => {
    if (autoTransitionRef.current) clearTimeout(autoTransitionRef.current);
    setCatState(state);
  };

  return (
    <GestureHandlerRootView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#0d0d1a" />
      <View style={styles.canvas}>
        {isOn && <DraggableCat catState={catState} />}
      </View>
      <ControlPanel
        isOn={isOn}
        catState={catState}
        onToggle={handleToggle}
        onStateChange={handleStateChange}
      />
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0d0d1a',
  },
  canvas: {
    flex: 1,
  },
});
