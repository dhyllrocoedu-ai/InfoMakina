import { colors, radius, spacing, typography } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';

type SettingRowProps = {
  label: string;
  description?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  value?: string;
  showToggle?: boolean;
  toggleValue?: boolean;
  onToggleChange?: (value: boolean) => void;
  showChevron?: boolean;
  onPress?: () => void;
  destructive?: boolean;
  isFirst?: boolean;
  isLast?: boolean;
  badge?: string;
  badgeColor?: string;
};

export function SettingRow({
  label,
  description,
  icon,
  iconColor = colors.textMuted,
  value,
  showToggle = false,
  toggleValue = false,
  onToggleChange,
  showChevron = false,
  onPress,
  destructive = false,
  isFirst = false,
  isLast = false,
  badge,
  badgeColor = colors.primary,
}: SettingRowProps) {
  const borderColor = destructive ? colors.primary : colors.border;
  const labelColor = destructive ? colors.primary : colors.text;

  const rowStyle = [
    styles.row,
    isFirst && styles.rowFirst,
    isLast && styles.rowLast,
    !isLast && { borderBottomWidth: 1, borderBottomColor: borderColor },
  ];

  const content = (
    <View style={rowStyle}>
      {icon && (
        <View style={[styles.iconContainer, { backgroundColor: iconColor + '15' }]}>
          <Ionicons name={icon} size={20} color={iconColor} />
        </View>
      )}
      <View style={styles.textContainer}>
        <Text style={[styles.label, { color: labelColor }]}>{label}</Text>
        {description && <Text style={styles.description}>{description}</Text>}
      </View>
      {badge && (
        <View style={[styles.badge, { backgroundColor: badgeColor }]}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      )}
      {value && !showToggle && <Text style={styles.value}>{value}</Text>}
      {showToggle && (
        <Switch
          value={toggleValue}
          onValueChange={onToggleChange}
          trackColor={{ true: colors.primary, false: colors.border }}
          thumbColor={colors.text}
          style={styles.toggle}
        />
      )}
      {showChevron && !showToggle && (
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      )}
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => pressed && styles.pressed}>
        {content}
      </Pressable>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  rowFirst: {
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
  },
  rowLast: {
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
  },
  pressed: {
    opacity: 0.7,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  textContainer: {
    flex: 1,
  },
  label: {
    ...typography.body,
    fontSize: 15,
  },
  description: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  value: {
    ...typography.caption,
    color: colors.textSecondary,
    marginRight: spacing.xs,
  },
  toggle: {
    marginLeft: spacing.sm,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
    marginRight: spacing.sm,
  },
  badgeText: {
    ...typography.label,
    color: '#FFF',
    fontSize: 10,
  },
});