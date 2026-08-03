import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTemp } from '../../context/TempContext';
import { useTheme } from '../../context/ThemeContext';

export default function TemperatureScreen() {
  const { theme } = useTheme();
  const { currentTemp, updateTemperature } = useTemp();

  const [targetTemp, setTargetTemp] = useState(32);
  const [savedTargetTemp, setSavedTargetTemp] = useState(32);
  const [isUpdating, setIsUpdating] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const hasChanges = targetTemp !== savedTargetTemp;

  const statusConfig = useMemo(() => {
    if (currentTemp === null || currentTemp === undefined) {
      return {
        label: 'Offline',
        gradient: ['#C2B9BD', '#948A8E'] as const,
        dotColor: '#F2EEEE',
        humidity: '--%',
        tempDisplay: '--°C',
        updatedText: 'Sensor offline',
      };
    }
    if (currentTemp <= 26) {
      return {
        label: 'Cooling',
        gradient: ['#7FB8FC', '#2F6FED'] as const,
        dotColor: '#EAF3FF',
        humidity: '60%',
        tempDisplay: `${currentTemp}°C`,
        updatedText: 'Last Updated: 10:42 AM',
      };
    }
    if (currentTemp <= 37) {
      return {
        label: 'Optimal',
        gradient: ['#7FD8A3', '#3FA66E'] as const,
        dotColor: '#EAFFF2',
        humidity: '65%',
        tempDisplay: `${currentTemp}°C`,
        updatedText: 'Last Updated: 10:42 AM',
      };
    }
    if (currentTemp <= 38) {
      return {
        label: 'Warning',
        gradient: ['#FFCF6B', '#F2994A'] as const,
        dotColor: '#FFF6E6',
        humidity: '58%',
        tempDisplay: `${currentTemp}°C`,
        updatedText: 'Last Updated: 10:42 AM',
      };
    }
    return {
      label: 'Critical',
      gradient: ['#FF8F6B', '#D43C4A'] as const,
      dotColor: '#FFECEC',
      humidity: '71%',
      tempDisplay: `${currentTemp}°C`,
      updatedText: 'Last Updated: 10:42 AM',
    };
  }, [currentTemp]);

  const handleAdjust = (type: 'up' | 'down') => {
    setTargetTemp((prev) => (type === 'up' ? prev + 1 : prev - 1));
  };

  const cancelChanges = () => {
    setTargetTemp(savedTargetTemp);
  };

  const confirmOverride = () => {
    if (!hasChanges || isUpdating) return;
    setIsUpdating(true);

    setTimeout(() => {
      setIsUpdating(false);
      setSavedTargetTemp(targetTemp);
      updateTemperature(targetTemp);

      setToastMessage(`Target updated to ${targetTemp}°C`);
      setTimeout(() => {
        setToastMessage(null);
      }, 2500);
    }, 900);
  };

  const statusBarStyle = theme.isDark ? 'light-content' : 'dark-content';

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={statusBarStyle} />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, { color: theme.headerText }]}>Temperature</Text>

        {/* Current Area Selector */}
        <TouchableOpacity 
          style={[styles.areaSelector, { backgroundColor: theme.itemBg || '#FFF' }]} 
          activeOpacity={0.8}
        >
          <View style={styles.areaLeft}>
            <View style={styles.areaPin}>
              <Ionicons name="location-sharp" size={16} color="#FF6B81" />
            </View>
            <View>
              <Text style={styles.areaTextLabel}>CURRENT AREA</Text>
              <Text style={[styles.areaTextValue, { color: theme.text }]}>Brooding Area 1</Text>
            </View>
          </View>
          <Ionicons name="chevron-down" size={16} color="#8E8E93" />
        </TouchableOpacity>

        {/* Hero Card */}
        <LinearGradient
          colors={statusConfig.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >
          <Text style={styles.heroLabel}>CURRENT TEMPERATURE</Text>
          <Text style={styles.heroValue}>{statusConfig.tempDisplay}</Text>

          <View style={styles.statusBadge}>
            <View style={[styles.statusDot, { backgroundColor: statusConfig.dotColor }]} />
            <Text style={styles.statusBadgeText}>{statusConfig.label}</Text>
          </View>

          <View style={styles.heroDivider} />

          <View style={styles.heroSubRow}>
            <Ionicons name="water" size={14} color="#FFF" style={{ marginRight: 4 }} />
            <Text style={styles.heroSubText}>Humidity {statusConfig.humidity}</Text>
          </View>
          <Text style={styles.heroUpdated}>{statusConfig.updatedText}</Text>
        </LinearGradient>

        {/* Manual Override Section */}
        <Text style={[styles.sectionLabel, { color: theme.text }]}>MANUAL OVERRIDE</Text>
        <View style={[styles.overrideCard, { backgroundColor: theme.itemBg }]}>
          <Text style={[styles.overrideTitle, { color: theme.text }]}>Adjust Target Temperature</Text>

          <View style={styles.controlsRow}>
            <TouchableOpacity
              style={styles.stepperBtn}
              onPress={() => handleAdjust('down')}
              activeOpacity={0.7}
            >
              <Ionicons name="remove" size={24} color="#FF6B81" />
            </TouchableOpacity>

            <View style={styles.targetCenter}>
              <Text style={styles.targetCaption}>TARGET TEMPERATURE</Text>
              <Text style={[styles.targetValue, { color: theme.text }]}>{targetTemp}°C</Text>
            </View>

            <TouchableOpacity
              style={styles.stepperBtn}
              onPress={() => handleAdjust('up')}
              activeOpacity={0.7}
            >
              <Ionicons name="add" size={24} color="#FF6B81" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.btnCancel, { backgroundColor: theme.itemBg }]}
            onPress={cancelChanges}
            activeOpacity={0.7}
          >
            <Text style={[styles.btnCancelText, { color: theme.text }]}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btnConfirmContainer, !hasChanges && { opacity: 0.4 }]}
            onPress={confirmOverride}
            disabled={!hasChanges || isUpdating}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#C41E23', '#FFB800']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.btnConfirm}
            >
              {isUpdating ? (
                <View style={styles.loadingRow}>
                  <ActivityIndicator size="small" color="#FFF" style={{ marginRight: 8 }} />
                  <Text style={styles.btnConfirmText}>Updating</Text>
                </View>
              ) : (
                <Text style={styles.btnConfirmText}>Confirm Change</Text>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* System Info Section */}
        <Text style={[styles.sectionLabel, { color: theme.text }]}>SYSTEM INFO</Text>
        <View style={[styles.infoCard, { backgroundColor: theme.itemBg }]}>
          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <View style={styles.infoIcon}>
                <Ionicons name="thermometer" size={14} color="#FF6B81" />
              </View>
              <Text style={[styles.infoLabel, { color: theme.text }]}>Current Target</Text>
            </View>
            <Text style={[styles.infoValue, { color: theme.text }]}>{savedTargetTemp}°C</Text>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <View style={styles.infoIcon}>
                <Ionicons name="shield-checkmark" size={14} color="#FF6B81" />
              </View>
              <Text style={[styles.infoLabel, { color: theme.text }]}>Safe Range</Text>
            </View>
            <Text style={[styles.infoValue, { color: theme.text }]}>31°C – 35°C</Text>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <View style={styles.infoIcon}>
                <Ionicons name="radio" size={14} color="#FF6B81" />
              </View>
              <Text style={[styles.infoLabel, { color: theme.text }]}>Sensor Status</Text>
            </View>
            <Text style={[styles.infoValue, { color: '#00D26A' }]}>● Online</Text>
          </View>

          <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
            <View style={styles.infoLeft}>
              <View style={styles.infoIcon}>
                <Ionicons name="sync" size={14} color="#FF6B81" />
              </View>
              <Text style={[styles.infoLabel, { color: theme.text }]}>Last Sync</Text>
            </View>
            <Text style={[styles.infoValue, { color: theme.text }]}>Just now</Text>
          </View>
        </View>
      </ScrollView>

      {/* Toast Banner */}
      {toastMessage && (
        <View style={styles.toast}>
          <View style={styles.toastCheck}>
            <Ionicons name="checkmark" size={12} color="#FFF" />
          </View>
          <Text style={styles.toastText}>{toastMessage}</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContainer: {
    paddingHorizontal: 25,
    paddingTop: 20,
    paddingBottom: 50,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  /* Area Selector */
  areaSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 24,
    elevation: 3,
  },
  areaLeft: { flexDirection: 'row', alignItems: 'center' },
  areaPin: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#e6e5e5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  areaTextLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#8E8E93',
  },
  areaTextValue: {
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 2,
  },

  /* Hero Card */
  heroCard: {
    borderRadius: 28,
    paddingVertical: 28,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
    elevation: 10,
    minHeight: 230,
  },
  heroLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 6,
  },
  heroValue: {
    fontSize: 76,
    fontWeight: 'bold',
    color: '#FFFFFF',
    lineHeight: 80,
  },
  statusBadge: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusBadgeText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  heroDivider: {
    width: '100%',
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.25)',
    marginVertical: 16,
  },
  heroSubRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroSubText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  heroUpdated: {
    marginTop: 4,
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.8,
  },

  /* Section Header */
  sectionLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 12,
    marginLeft: 4,
  },

  /* Override Card */
  overrideCard: {
    borderRadius: 28,
    padding: 24,
    marginBottom: 16,
    elevation: 4,
  },
  overrideTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 18,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepperBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#e6e5e5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  targetCenter: { flex: 1, alignItems: 'center' },
  targetCaption: {
    fontSize: 11,
    fontWeight: '700',
    color: '#8E8E93',
    marginBottom: 2,
  },
  targetValue: {
    fontSize: 34,
    fontWeight: 'bold',
  },

  /* Action Buttons */
  actionRow: {
    flexDirection: 'row',
    marginBottom: 24,
    gap: 12,
  },
  btnCancel: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#D1D1D6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnCancelText: {
    fontSize: 16,
    fontWeight: '600',
  },
  btnConfirmContainer: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    overflow: 'hidden',
    elevation: 4,
  },
  btnConfirm: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnConfirmText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  /* Info Card */
  infoCard: {
    borderRadius: 28,
    paddingHorizontal: 22,
    paddingVertical: 8,
    marginBottom: 16,
    elevation: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(209, 209, 214, 0.3)',
  },
  infoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e6e5e5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },

  /* Toast Banner */
  toast: {
    position: 'absolute',
    left: 25,
    right: 25,
    bottom: 30,
    backgroundColor: '#2C2C2E',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 10,
    zIndex: 100,
  },
  toastCheck: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#00D26A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  toastText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});