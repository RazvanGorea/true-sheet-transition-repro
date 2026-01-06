import { TrueSheet } from "@lodev09/react-native-true-sheet";
import {
  ReanimatedTrueSheet,
  ReanimatedTrueSheetProvider,
  useReanimatedTrueSheet,
} from "@lodev09/react-native-true-sheet/reanimated";
import { useRef, useState } from "react";
import { Button, useWindowDimensions, View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
} from "react-native-reanimated";
import { SafeAreaProvider } from "react-native-safe-area-context";

const Component = () => {
  const sheet = useRef<TrueSheet>(null);

  const { animatedIndex } = useReanimatedTrueSheet();

  const [renderContent, setRenderContent] = useState(false);

  const [contentHeight, setContentHeight] = useState(0);

  const { height: windowHeight } = useWindowDimensions();

  const boxStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(animatedIndex.value, [0, 1], [0, 1], "clamp"),
    };
  });

  return (
    <View
      style={{
        flex: 1,
        paddingTop: 100,
        backgroundColor: "rgba(0, 0, 0, 0.05)",
      }}
    >
      <Button
        title="Toggle content"
        onPress={() => {
          if (renderContent) {
            setRenderContent(false);
            setContentHeight(0);
          } else {
            setRenderContent(true);
          }
        }}
      />
      <Button title="Expand" onPress={() => sheet.current?.present(1)} />
      <ReanimatedTrueSheet
        ref={sheet}
        detents={
          contentHeight > 0 ? [0.06, contentHeight / windowHeight] : [0.06]
        }
        dimmed={false}
        dismissible={false}
        grabber={contentHeight > 0}
        initialDetentIndex={0}
      >
        {renderContent && (
          <Animated.View
            onLayout={(e) => setContentHeight(e.nativeEvent.layout.height)}
            style={[
              { backgroundColor: "red", width: 100, height: 100 },
              boxStyle,
            ]}
          />
        )}
      </ReanimatedTrueSheet>
    </View>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <ReanimatedTrueSheetProvider>
        <Component />
      </ReanimatedTrueSheetProvider>
    </SafeAreaProvider>
  );
}
