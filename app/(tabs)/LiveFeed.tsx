import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';

type CameraStatus = 'online' | 'connecting' | 'offline';

interface CameraConfig {
  id: string;
  title: string;
  penId: string;
  ipAddress: string; // e.g., '192.168.1.100'
  streamPort?: number; // default ESP32-CAM stream port is 81
  lastSeenText?: string;
}

export default function LiveFeedScreen() {
  const { theme } = useTheme();

  // Define your ESP32-CAM configurations here
  const farrowingConfig: CameraConfig = {
    id: 'farrowing',
    title: 'Farrowing Area',
    penId: 'Pen 01',
    ipAddress: '192.168.1.100', // <-- Replace with your Farrowing ESP32 IP
    streamPort: 81,
  };

  const broodingConfig: CameraConfig = {
    id: 'brooding',
    title: 'Brooding Area',
    penId: 'Pen 02',
    ipAddress: '192.168.1.101', // <-- Replace with your Brooding ESP32 IP
    streamPort: 81,
  };

  return (
    <View style={[styles.mainContainer, { backgroundColor: theme.background || '#FCF3F5' }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: theme.headerText || '#111111' }]}>
            Live Monitoring
          </Text>
          <Text style={styles.headerSubtitle}>
            Monitor the Farrowing and Brooding areas in real time.
          </Text>
        </View>

        {/* 1. Farrowing Area Camera Card */}
        <CameraFeedCard
          config={farrowingConfig}
          placeholderImage={require('./Pictures/Pig.png')}
          onPressExpand={() => console.log('Expand Farrowing Feed')}
        />

        {/* 2. Brooding Area Camera Card */}
        <CameraFeedCard
          config={broodingConfig}
          placeholderImage={require('./Pictures/Pig.png')}
          onPressExpand={() => console.log('Expand Brooding Feed')}
        />

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
}

interface FeedCardProps {
  config: CameraConfig;
  placeholderImage: any;
  onPressExpand?: () => void;
}

function CameraFeedCard({ config, placeholderImage, onPressExpand }: FeedCardProps) {
  const { title, penId, ipAddress, streamPort = 81 } = config;

  const [status, setStatus] = useState<CameraStatus>('connecting');
  const [lastSeen, setLastSeen] = useState<string>('Checking status...');

  const streamUrl = `http://${ipAddress}:${streamPort}/stream`;
  const pingUrl = `http://${ipAddress}`; // Base HTTP IP endpoint to test connection

  // =========================================================
  // AUTOMATIC ONLINE / CONNECTING / OFFLINE DETECTOR
  // =========================================================
  const checkCameraConnection = useCallback(async () => {
    // If we're retrying or initializing, set to connecting
    setStatus((prev) => (prev === 'offline' ? 'connecting' : prev));

    const controller = new AbortController();
    // Timeout ping request after 3.5 seconds
    const timeoutId = setTimeout(() => controller.abort(), 3500);

    try {
      const response = await fetch(pingUrl, {
        method: 'GET',
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (response.ok || response.status === 200) {
        setStatus('online');
        setLastSeen('Updated just now');
      } else {
        setStatus('offline');
      }
    } catch (error) {
      clearTimeout(timeoutId);
      setStatus('offline');
    }
  }, [pingUrl]);

  useEffect(() => {
    // 1. Run initial health check on component mount
    checkCameraConnection();

    // 2. Poll the ESP32-CAM every 10 seconds to detect disconnects
    const interval = setInterval(() => {
      checkCameraConnection();
    }, 10000);

    return () => clearInterval(interval);
  }, [checkCameraConnection]);

  // =========================================================
  // UI RENDER HELPERS
  // =========================================================
  const renderStatusBadge = () => {
    switch (status) {
      case 'online':
        return (
          <View style={[styles.statusBadge, styles.badgeOnline]}>
            <View style={[styles.badgeDot, { backgroundColor: '#2E7D32' }]} />
            <Text style={[styles.statusText, { color: '#2E7D32' }]}>Online</Text>
          </View>
        );
      case 'connecting':
        return (
          <View style={[styles.statusBadge, styles.badgeConnecting]}>
            <View style={[styles.badgeDot, { backgroundColor: '#B78103' }]} />
            <Text style={[styles.statusText, { color: '#B78103' }]}>Connecting</Text>
          </View>
        );
      case 'offline':
        return (
          <View style={[styles.statusBadge, styles.badgeOffline]}>
            <View style={[styles.badgeDot, { backgroundColor: '#D32F2F' }]} />
            <Text style={[styles.statusText, { color: '#D32F2F' }]}>Offline</Text>
          </View>
        );
    }
  };

  const renderContent = () => {
    if (status === 'online') {
      return (
        <View style={styles.mediaWrapper}>
          <Image
            source={{ uri: streamUrl }}
            style={styles.feedImage}
            // Fallback placeholder image if the image uri fails to decode
            defaultSource={placeholderImage}
          />

          <View style={styles.liveTag}>
            <View style={styles.liveRedDot} />
            <Text style={styles.liveTagText}>LIVE</Text>
          </View>

          <TouchableOpacity style={styles.expandIconBtn} onPress={onPressExpand}>
            <MaterialCommunityIcons name="crop-free" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      );
    }

    if (status === 'connecting') {
      return (
        <View style={styles.statePlaceholderConnecting}>
          <ActivityIndicator size="large" color="#D87588" style={{ marginBottom: 12 }} />
          <Text style={styles.stateTitle}>Connecting to camera...</Text>
          <Text style={styles.stateDescription}>
            Hang tight, we're establishing a secure link to {penId}.
          </Text>
        </View>
      );
    }

    // Offline State
    return (
      <View style={styles.statePlaceholderOffline}>
        <MaterialCommunityIcons name="satellite-variant" size={38} color="#9E9E9E" style={{ marginBottom: 10 }} />
        <Text style={styles.stateTitle}>Camera temporarily unavailable</Text>
        <Text style={styles.stateDescription}>
          Check camera power/Wi-Fi. Retrying automatically...
        </Text>
        <TouchableOpacity style={styles.retryBtn} onPress={checkCameraConnection}>
          <Text style={styles.retryBtnText}>Retry Connection</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.feedCard}>
      {/* Top Header */}
      <View style={styles.cardHeader}>
        <View style={styles.cardHeaderLeft}>
          <View style={styles.cameraIconBg}>
            <MaterialCommunityIcons name="video-outline" size={22} color="#C0536A" />
          </View>
          <View>
            <Text style={styles.cardTitle}>{title}</Text>
            <Text style={styles.deviceSubtext}>ESP32-CAM · {penId}</Text>
          </View>
        </View>
        {renderStatusBadge()}
      </View>

      {/* Main Card State Body */}
      {renderContent()}

      {/* Footer Timestamp */}
      <View style={styles.cardFooter}>
        <MaterialCommunityIcons name="clock-outline" size={14} color="#A0A0A0" style={{ marginRight: 5 }} />
        <Text style={styles.footerTimeText}>{lastSeen}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // ==========================================
  // 1. MAIN LAYOUT & HEADER
  // ==========================================
  mainContainer: { 
    flex: 1,
  },
  scrollContent: { 
    padding: 20, 
    paddingTop: 60,
  },
  header: { 
    marginBottom: 24,
  },
  headerTitle: { 
    fontSize: 32, 
    fontWeight: '800', 
    letterSpacing: -0.5,
  },
  headerSubtitle: { 
    fontSize: 14, 
    color: '#8A8A8E', 
    marginTop: 4, 
    lineHeight: 20,
  },
  bottomSpacer: { 
    height: 40,
  },

  // ==========================================
  // 2. CARD CONTAINER & HEADER
  // ==========================================
  feedCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 18,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  cardHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 16,
  },
  cardHeaderLeft: { 
    flexDirection: 'row', 
    alignItems: 'center',
  },
  cameraIconBg: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#FDECF0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardTitle: { 
    fontSize: 18, 
    fontWeight: '700', 
    color: '#1A1A1A',
  },
  deviceSubtext: { 
    fontSize: 12, 
    color: '#8E8E93', 
    marginTop: 2,
  },

  // ==========================================
  // 3. STATUS BADGES
  // ==========================================
  statusBadge: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 10, 
    paddingVertical: 5, 
    borderRadius: 12,
  },
  badgeDot: { 
    width: 6, 
    height: 6, 
    borderRadius: 3, 
    marginRight: 6,
  },
  statusText: { 
    fontSize: 12, 
    fontWeight: '700',
  },
  badgeOnline: { 
    backgroundColor: '#E8F5E9',
  },
  badgeConnecting: { 
    backgroundColor: '#FFF8E1',
  },
  badgeOffline: { 
    backgroundColor: '#FFEBEE',
  },

  // ==========================================
  // 4. LIVE STREAM & MEDIA CONTENT
  // ==========================================
  mediaWrapper: {
    position: 'relative',
    width: '100%',
    height: 200,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#000000',
  },
  feedImage: { 
    width: '100%', 
    height: '100%', 
    resizeMode: 'cover',
  },
  liveTag: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  liveRedDot: { 
    width: 6, 
    height: 6, 
    borderRadius: 3, 
    backgroundColor: '#FF3B30', 
    marginRight: 6,
  },
  liveTagText: { 
    color: '#FFFFFF', 
    fontSize: 10, 
    fontWeight: '800', 
    letterSpacing: 0.5,
  },
  expandIconBtn: { 
    position: 'absolute', 
    top: 12, 
    right: 12, 
    backgroundColor: 'rgba(0, 0, 0, 0.4)', 
    padding: 8, 
    borderRadius: 10,
  },

  // ==========================================
  // 5. CONNECTING / OFFLINE PLACEHOLDERS
  // ==========================================
  statePlaceholderConnecting: {
    width: '100%',
    height: 190,
    backgroundColor: '#FDECF0',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  statePlaceholderOffline: {
    width: '100%',
    height: 200,
    backgroundColor: '#F4F4F6',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  stateTitle: { 
    fontSize: 15, 
    fontWeight: '700', 
    color: '#2C2C2C', 
    marginBottom: 6, 
    textAlign: 'center',
  },
  stateDescription: { 
    fontSize: 12, 
    color: '#7C7C80', 
    textAlign: 'center', 
    lineHeight: 18,
  },
  retryBtn: {
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#E0536C',
    borderRadius: 12,
  },
  retryBtnText: { 
    color: '#FFFFFF', 
    fontSize: 12, 
    fontWeight: '700',
  },

  // ==========================================
  // 6. CARD FOOTER
  // ==========================================
  cardFooter: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginTop: 12,
  },
  footerTimeText: { 
    fontSize: 12, 
    color: '#A0A0A0',
  },
});
