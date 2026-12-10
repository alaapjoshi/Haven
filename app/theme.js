import { StyleSheet } from 'react-native';

export const colors = {
  background: '#F5F7FA',
  surface: '#FFFFFF',
  text: '#152332',
  muted: '#516071',
  border: '#D8DFE8',
  accent: '#215C70',
  accentSoft: '#DBEEF3',
};

export const spacing = { small: 8, medium: 16 };
export const radius = 12;
export const contentWidth = 400;
export const type = { body: 16, title: 40, icon: 24 };

export const panelStyles = StyleSheet.create({
  content: {
    flexShrink: 1,
    width: '100%',
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.small,
  },
  text: {
    color: colors.text,
    fontSize: type.body,
  },
  mutedText: {
    color: colors.muted,
    fontSize: type.body,
  },
});
