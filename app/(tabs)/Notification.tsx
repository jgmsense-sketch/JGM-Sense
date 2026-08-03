import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

// --- TYPES ---
interface NotificationItem {
  id: string;
  title: string;
  body: string;
  type: string;
  time: string;
  dateGroup: 'TODAY' | 'YESTERDAY';
  unread: boolean;
  iconColor?: string;
  iconBg?: string;
}

// --- INITIAL MOCK DATA ---
const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  // Temperature
  {
    id: '1',
    title: 'Critical temperature in Brooding Area 1',
    body: 'Reading reached 46°C, above the safe range.',
    type: 'Temperature',
    time: '10:42 AM',
    dateGroup: 'TODAY',
    unread: true,
    iconColor: '#E53935',
    iconBg: '#FFEBEE',
  },
  {
    id: '2',
    title: 'Temperature trending high',
    body: 'Farrowing Area is approaching warning threshold.',
    type: 'Temperature',
    time: '9:15 AM',
    dateGroup: 'TODAY',
    unread: true,
    iconColor: '#FB8C00',
    iconBg: '#FFF3E0',
  },
  {
    id: '3',
    title: 'Temperature back to optimal',
    body: 'Brooding Area 1 returned to safe range.',
    type: 'Temperature',
    time: '8:03 PM',
    dateGroup: 'YESTERDAY',
    unread: false,
    iconColor: '#4CAF50',
    iconBg: '#E8F5E9',
  },
  {
    id: '4',
    title: 'Manual override applied',
    body: 'Target temperature set to 32°C by Ashley.',
    type: 'Temperature',
    time: '6:30 PM',
    dateGroup: 'YESTERDAY',
    unread: false,
    iconColor: '#FB8C00',
    iconBg: '#FFF3E0',
  },

  // Added Record
  {
    id: '5',
    title: 'New Piglet Born',
    body: 'A new record was added for Sow #12.',
    type: 'Added Record',
    time: '11:10 AM',
    dateGroup: 'TODAY',
    unread: true,
  },
  {
    id: '6',
    title: 'Sow Gestation Registered',
    body: 'Sow #08 added to Gestation list.',
    type: 'Added Record',
    time: '08:30 AM',
    dateGroup: 'TODAY',
    unread: true,
  },

  // Cleared Data
  {
    id: '7',
    title: 'Storage Cleaned',
    body: 'Old logs have been cleared.',
    type: 'Cleared Data',
    time: '09:00 AM',
    dateGroup: 'TODAY',
    unread: false,
  },
];

// --- CATEGORIES DEFINITION ---
const CATEGORY_CONFIG = [
  {
    id: 'All',
    title: 'All',
    description: 'View every notification.',
    icon: 'card-outline',
  },
  {
    id: 'Temperature',
    title: 'Temperature',
    description: 'Temperature alerts and system warnings.',
    icon: 'thermometer-outline',
  },
  {
    id: 'Added Record',
    title: 'Added Record',
    description: 'Newly created sow and piglet records.',
    icon: 'add-outline',
  },
  {
    id: 'Cleared Data',
    title: 'Cleared Data',
    description: 'Archived or cleared notifications.',
    icon: 'trash-outline',
  },
];

export default function NotificationsScreen() {
  const { theme, isDarkModeEnabled } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const router = useRouter();

  // Dynamic colors derived from dark mode state
  const bgColor = theme.background || (isDarkModeEnabled ? '#121212' : '#FAF2F3');
  const cardBg = isDarkModeEnabled ? '#1E1E1E' : (theme.cardBg || '#FFFFFF');
  const textColor = isDarkModeEnabled ? '#FFFFFF' : (theme.text || '#2D1F21');
  const subtextColor = isDarkModeEnabled ? '#A0A0A0' : (theme.sectionTitle || '#A08C90');
  const iconBgColor = isDarkModeEnabled ? '#2D2024' : '#FFF0F2';

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, unread: false } : item))
    );
  };

  const getUnreadCount = (categoryId: string) => {
    if (categoryId === 'All') {
      return notifications.filter((n) => n.unread).length;
    }
    return notifications.filter(
      (n) => n.type.toLowerCase() === categoryId.toLowerCase() && n.unread
    ).length;
  };

  const getCategoryIcon = (categoryType: string) => {
    switch (categoryType.toLowerCase()) {
      case 'temperature':
        return 'thermometer-outline';
      case 'added record':
        return 'add-outline';
      case 'cleared data':
        return 'trash-outline';
      default:
        return 'notifications-outline';
    }
  };

  const filteredItems = notifications.filter((item) => {
    if (!selectedCategory || selectedCategory === 'All') return true;
    return item.type.toLowerCase() === selectedCategory.toLowerCase();
  });

  const todayItems = filteredItems.filter((i) => i.dateGroup === 'TODAY');
  const yesterdayItems = filteredItems.filter((i) => i.dateGroup === 'YESTERDAY');

  const handleBackPress = () => {
    if (selectedCategory) {
      setSelectedCategory(null);
    } else {
      router.replace('/Account');
    }
  };

  // -----------------------------------------------------------------
  // 1. CATEGORIES MAIN VIEW
  // -----------------------------------------------------------------
  if (!selectedCategory) {
    return (
      <View style={[styles.container, { backgroundColor: bgColor }]}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
            <Ionicons name="chevron-back" size={26} color={textColor} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: textColor }]}>
            Notifications
          </Text>
        </View>

        {/* Category Cards */}
        <FlatList
          data={CATEGORY_CONFIG}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listPadding}
          renderItem={({ item }) => {
            const count = getUnreadCount(item.id);

            return (
              <TouchableOpacity
                activeOpacity={0.8}
                style={[styles.cardItem, { backgroundColor: cardBg }]}
                onPress={() => setSelectedCategory(item.id)}
              >
                {/* Left Soft Icon Circle */}
                <View style={[styles.iconCircle, { backgroundColor: iconBgColor }]}>
                  <Ionicons name={item.icon as any} size={22} color="#D97383" />
                </View>

                {/* Title & Subtitle */}
                <View style={styles.textContainer}>
                  <Text style={[styles.cardTitle, { color: textColor }]}>
                    {item.title}
                  </Text>
                  <Text style={[styles.cardDescription, { color: subtextColor }]}>
                    {item.description}
                  </Text>
                </View>

                {/* Right Count Badge & Chevron */}
                <View style={styles.rightContainer}>
                  {count > 0 && (
                    <View style={styles.countBadge}>
                      <Text style={styles.countText}>{count}</Text>
                    </View>
                  )}
                  <Ionicons name="chevron-forward" size={16} color={subtextColor} />
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    );
  }

  // -----------------------------------------------------------------
  // 2. CATEGORY DETAILS VIEW
  // -----------------------------------------------------------------
  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      {/* Detail Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
          <Ionicons name="chevron-back" size={26} color={textColor} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textColor }]}>
          {selectedCategory}
        </Text>
      </View>

      <FlatList
        data={[]}
        renderItem={null}
        contentContainerStyle={styles.listPadding}
        ListHeaderComponent={
          <View>
            {/* TODAY */}
            {todayItems.length > 0 && (
              <View style={styles.groupSection}>
                <Text style={[styles.sectionHeader, { color: subtextColor }]}>
                  TODAY
                </Text>
                {todayItems.map((item) => (
                  <NotificationDetailCard
                    key={item.id}
                    item={item}
                    cardBg={cardBg}
                    textColor={textColor}
                    subtextColor={subtextColor}
                    fallbackIcon={getCategoryIcon(item.type)}
                    onPress={() => markAsRead(item.id)}
                  />
                ))}
              </View>
            )}

            {/* YESTERDAY */}
            {yesterdayItems.length > 0 && (
              <View style={styles.groupSection}>
                <Text style={[styles.sectionHeader, { color: subtextColor }]}>
                  YESTERDAY
                </Text>
                {yesterdayItems.map((item) => (
                  <NotificationDetailCard
                    key={item.id}
                    item={item}
                    cardBg={cardBg}
                    textColor={textColor}
                    subtextColor={subtextColor}
                    fallbackIcon={getCategoryIcon(item.type)}
                    onPress={() => markAsRead(item.id)}
                  />
                ))}
              </View>
            )}

            {/* EMPTY STATE */}
            {filteredItems.length === 0 && (
              <View style={styles.emptyContainer}>
                <Text style={{ color: subtextColor, fontSize: 14 }}>
                  No notifications in this category.
                </Text>
              </View>
            )}
          </View>
        }
      />
    </View>
  );
}

// Sub-component for individual notification cards
function NotificationDetailCard({
  item,
  cardBg,
  textColor,
  subtextColor,
  fallbackIcon,
  onPress,
}: {
  item: NotificationItem;
  cardBg: string;
  textColor: string;
  subtextColor: string;
  fallbackIcon: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[styles.detailCard, { backgroundColor: cardBg }]}
    >
      <View style={[styles.detailIconCircle, { backgroundColor: item.iconBg || '#FFF0F2' }]}>
        <Ionicons
          name={(fallbackIcon as any) || 'notifications-outline'}
          size={20}
          color={item.iconColor || '#D97383'}
        />
      </View>

      <View style={styles.textContainer}>
        <Text style={[styles.detailTitle, { color: textColor }]}>
          {item.title}
        </Text>
        <Text style={[styles.detailBody, { color: subtextColor }]}>
          {item.body}
        </Text>
        <Text style={[styles.detailTime, { color: subtextColor }]}>{item.time}</Text>
      </View>

      {/* Red Unread Indicator Dot */}
      {item.unread && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  backButton: {
    padding: 4,
    marginRight: 8,
    marginLeft: -4,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  listPadding: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },

  // Main Category Cards
  cardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderRadius: 24,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 2,
  },
  cardDescription: {
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginLeft: 10,
  },
  countBadge: {
    backgroundColor: '#EE8898',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  countText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  },

  // Detail View Cards
  groupSection: {
    marginBottom: 10,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 12,
    marginLeft: 4,
  },
  detailCard: {
    flexDirection: 'row',
    padding: 18,
    borderRadius: 20,
    marginBottom: 14,
    alignItems: 'flex-start',
    position: 'relative',
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  detailIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  detailTitle: {
    fontWeight: '700',
    fontSize: 15,
    lineHeight: 20,
  },
  detailBody: {
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
  detailTime: {
    fontSize: 12,
    marginTop: 8,
    fontWeight: '600',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EE8898',
    position: 'absolute',
    top: 18,
    right: 18,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
});