import React from 'react';
import { Dimensions } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { CAT_STATES } from '../sprites';
import { CatState } from '../types';
import PixelCat from './PixelCat';

const PIXEL_SIZE = 5;
const GRID_W = 12;
const GRID_H = 12;
const CAT_W = PIXEL_SIZE * GRID_W;
const CAT_H = PIXEL_SIZE * GRID_H;

interface Props {
  catState: CatState;
}

export default function DraggableCat({ catState }: Props) {
  const { width: screenW, height: screenH } = Dimensions.get('window');

  const startX = useSharedValue(screenW / 2 - CAT_W / 2);
  const startY = useSharedValue(screenH - CAT_H - 100);
  const offsetX = useSharedValue(startX.value);
  const offsetY = useSharedValue(startY.value);

  const panGesture = Gesture.Pan()
    .onBegin(() => {
      startX.value = offsetX.value;
      startY.value = offsetY.value;
    })
    .onChange((e) => {
      offsetX.value = startX.value + e.translationX;
      offsetY.value = startY.value + e.translationY;
    })
    .onEnd(() => {
      // Snap back if dragged off screen edges
      const minX = 0;
      const maxX = screenW - CAT_W;
      const minY = 60;
      const maxY = screenH - CAT_H - 20;

      if (offsetX.value < minX || offsetX.value > maxX) {
        offsetX.value = withSpring(Math.max(minX, Math.min(maxX, offsetX.value)));
      }
      if (offsetY.value < minY || offsetY.value > maxY) {
        offsetY.value = withSpring(Math.max(minY, Math.min(maxY, offsetY.value)));
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    position: 'absolute',
    left: offsetX.value,
    top: offsetY.value,
  }));

  const config = CAT_STATES[catState];

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={animatedStyle}>
        <PixelCat
          frames={config.frames}
          frameDurationMs={config.frameDurationMs}
        />
      </Animated.View>
    </GestureDetector>
  );
}
