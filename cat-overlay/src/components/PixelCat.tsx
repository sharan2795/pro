import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { PALETTE } from '../palette';
import { Frame } from '../types';

const PIXEL_SIZE = 5;

interface Props {
  frames: Frame[];
  frameDurationMs: number;
  scale?: number;
}

export default function PixelCat({ frames, frameDurationMs, scale = 1 }: Props) {
  const [frameIdx, setFrameIdx] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (frames.length <= 1) {
      setFrameIdx(0);
      return;
    }
    timerRef.current = setInterval(() => {
      setFrameIdx((i) => (i + 1) % frames.length);
    }, frameDurationMs);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [frames, frameDurationMs]);

  // Reset to first frame when frames change (state change)
  useEffect(() => {
    setFrameIdx(0);
  }, [frames]);

  const currentFrame = frames[frameIdx];
  const px = PIXEL_SIZE * scale;

  return (
    <View style={{ flexDirection: 'column' }}>
      {currentFrame.rows.map((row, rowIdx) => (
        <View key={rowIdx} style={{ flexDirection: 'row' }}>
          {row.split('').map((char, colIdx) => {
            const color = PALETTE[char] ?? 'transparent';
            return (
              <View
                key={colIdx}
                style={{
                  width: px,
                  height: px,
                  backgroundColor: color === 'transparent' ? undefined : color,
                }}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}
