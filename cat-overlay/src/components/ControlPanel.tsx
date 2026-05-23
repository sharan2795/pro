import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Switch,
  ScrollView,
} from 'react-native';
import { CatState } from '../types';
import { CAT_STATES, STATE_ORDER } from '../sprites';

interface Props {
  isOn: boolean;
  catState: CatState;
  onToggle: (val: boolean) => void;
  onStateChange: (state: CatState) => void;
}

export default function ControlPanel({ isOn, catState, onToggle, onStateChange }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Cat Overlay</Text>
        <View style={styles.toggleRow}>
          <Text style={styles.toggleLabel}>{isOn ? 'ON' : 'OFF'}</Text>
          <Switch
            value={isOn}
            onValueChange={onToggle}
            trackColor={{ false: '#444', true: '#e8a0b0' }}
            thumbColor={isOn ? '#fff' : '#888'}
          />
        </View>
      </View>

      {isOn && (
        <>
          <Text style={styles.sectionLabel}>Cat mood</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.stateRow}>
            {STATE_ORDER.map((stateKey) => {
              const config = CAT_STATES[stateKey];
              const active = catState === stateKey;
              return (
                <TouchableOpacity
                  key={stateKey}
                  style={[styles.stateBtn, active && styles.stateBtnActive]}
                  onPress={() => onStateChange(stateKey as CatState)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.stateEmoji}>{config.emoji}</Text>
                  <Text style={[styles.stateLabel, active && styles.stateLabelActive]}>
                    {config.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <Text style={styles.hint}>
            Drag your cat anywhere on screen
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#1a1a2e',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 36,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  toggleLabel: {
    color: '#aaa',
    fontSize: 13,
    fontWeight: '600',
  },
  sectionLabel: {
    color: '#888',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
  },
  stateRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  stateBtn: {
    alignItems: 'center',
    backgroundColor: '#2a2a3e',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginRight: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  stateBtnActive: {
    borderColor: '#e8a0b0',
    backgroundColor: '#3a2a3e',
  },
  stateEmoji: {
    fontSize: 22,
    marginBottom: 4,
  },
  stateLabel: {
    color: '#888',
    fontSize: 11,
    fontWeight: '500',
  },
  stateLabelActive: {
    color: '#e8a0b0',
  },
  hint: {
    color: '#555',
    fontSize: 12,
    textAlign: 'center',
  },
});
