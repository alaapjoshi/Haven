import React, { useState } from 'react';
import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import YoutubePlayer from 'react-native-youtube-iframe';
import AlarmList from './AlarmList';
import CameraFeed from './CameraFeed';
import { colors, contentWidth, radius, spacing, type } from './theme';

function ExpandablePanel({ label, children }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.section}>
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        onPress={() => setExpanded((previous) => !previous)}
        style={styles.button}
      >
        <Text style={styles.buttonText}>{expanded ? 'Hide' : 'Show'} {label}</Text>
      </TouchableOpacity>
      {expanded && <View style={styles.panel}>{children}</View>}
    </View>
  );
}

export default function HomeScreen() {
  const [isArmed, setIsArmed] = useState(false);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
      <Text accessibilityRole="header" style={styles.title}>Haven</Text>
      <ExpandablePanel label="Recent Alarms"><AlarmList /></ExpandablePanel>
      <ExpandablePanel label="Camera Feed"><CameraFeed /></ExpandablePanel>
      <View style={styles.video}>
        <YoutubePlayer height={300} play={false} videoId="iee2TATGMyI" />
      </View>
      <Text style={styles.armingLabel}>{isArmed ? 'Armed' : 'Disarmed'}</Text>
      <Switch
        accessibilityLabel="Arm system"
        trackColor={{ false: colors.border, true: colors.accent }}
        thumbColor={colors.surface}
        ios_backgroundColor={colors.border}
        onValueChange={setIsArmed}
        value={isArmed}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: spacing.medium,
    paddingVertical: spacing.small,
    gap: spacing.small,
  },
  title: {
    color: colors.text,
    fontSize: type.title,
    fontWeight: '700',
    marginBottom: spacing.small,
  },
  section: {
    flexShrink: 1,
    width: '100%',
    maxWidth: contentWidth,
    gap: spacing.small,
  },
  button: {
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderRadius: radius,
    padding: spacing.medium,
  },
  buttonText: {
    color: colors.surface,
    fontSize: type.body,
    fontWeight: '600',
  },
  panel: {
    flexShrink: 1,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius,
    padding: spacing.small,
  },
  video: {
    width: '100%',
    maxWidth: contentWidth,
  },
  armingLabel: {
    color: colors.text,
    fontSize: type.body,
    fontWeight: '600',
  },
});
