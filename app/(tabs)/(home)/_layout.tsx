import { Stack } from 'expo-router';
import { View, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../../../src/hooks/useTheme';
import YouTubeLogo from '../../../src/components/YouTubeLogo';

function HomeHeader() {
  const { colors, isDark } = useTheme();
  const router = useRouter();

  return (
    <View style={[styles.header, { backgroundColor: colors.headerBackground, borderBottomColor: colors.border }]}>
      <View style={styles.headerLeft}>
        <YouTubeLogo size="medium" />
      </View>
      <View style={styles.headerRight}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => router.push('/search')}
        >
          <MaterialIcons
            name="search"
            size={24}
            color={colors.icon}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons
            name="notifications-outline"
            size={24}
            color={colors.icon}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <MaterialIcons
            name="account-circle"
            size={28}
            color={colors.icon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function HomeLayout() {
  const { colors } = useTheme();

  return (
    <Stack
      screenOptions={{
        header: () => <HomeHeader />,
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Stack.Screen name="index" />
    </Stack>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Platform.OS === 'web' ? 16 : 12,
    paddingTop: Platform.OS === 'ios' ? 48 : Platform.OS === 'android' ? 10 : 12,
    paddingBottom: 8,
    borderBottomWidth: Platform.OS === 'web' ? 0 : 0,
    elevation: Platform.OS === 'android' ? 2 : 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Platform.OS === 'web' ? 20 : 16,
  },
  iconButton: {
    padding: Platform.OS === 'web' ? 8 : 6,
  },
});