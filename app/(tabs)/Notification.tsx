import Ionicons from '@expo/vector-icons/Ionicons'; // Import icons for the back arrow
import { useRouter } from 'expo-router'; // Import router
import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const MOCK_NOTIFICATIONS = [
  { id: '1', title: 'Temperature Spike', body: 'Regulating sudden spike...', type: 'Temperature', time: '12:04 pm' },
  { id: '2', title: 'New Piglet Born', body: 'A new record was added.', type: 'Added Record', time: '11:10 am' },
  { id: '3', title: 'Storage Cleaned', body: 'Old logs have been cleared.', type: 'cleared data', time: '09:00 am' },
];

const FILTERS = ['All', 'Temperature', 'Added Record', 'cleared data'];

export default function NotificationsScreen() {
  const [activeFilter, setActiveFilter] = useState('All');
  const router = useRouter(); // Initialize router

  const filteredData = MOCK_NOTIFICATIONS.filter(item => 
    activeFilter === 'All' ? true : item.type === activeFilter
  );

  return (
    <View style={styles.container}>
      {/* --- HEADER WITH BACK BUTTON --- */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={28} color="#F7A8B8" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      {/* 1. Filter Header */}
      <View style={styles.filterBar}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={FILTERS}
          renderItem={({ item }) => (
            <TouchableOpacity 
              onPress={() => setActiveFilter(item)}
              style={[styles.filterBtn, activeFilter === item && styles.activeFilterBtn]}
            >
              <Text style={[styles.filterText, activeFilter === item && styles.activeFilterText]}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* 2. Notifications List */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <View style={styles.notificationCard}>
            <View style={styles.iconPlaceholder} />
            <View style={styles.textContainer}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.body}>{item.body}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FCF3F5', paddingTop: 50 },
  
  // Header Styles
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    marginBottom: 10 
  },
  backButton: { 
    padding: 5, 
    marginRight: 10 
  },
  headerTitle: { 
    fontSize: 24, 
    fontWeight: '700', 
    color: '#333' 
  },

  filterBar: { 
    paddingVertical: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: '#F0E0E5' 
  },
  filterBtn: { 
    paddingHorizontal: 20, 
    paddingVertical: 8, 
    borderRadius: 20, 
    backgroundColor: '#FFF', 
    borderWidth: 1,
    borderColor: '#F7A8B8',
    marginHorizontal: 5 
  },
  activeFilterBtn: { 
    backgroundColor: '#F7A8B8' 
  },
  filterText: { 
    color: '#F7A8B8', 
    fontWeight: '600' 
  },
  activeFilterText: { 
    color: '#FFF' 
  },
  notificationCard: { 
    flexDirection: 'row', 
    padding: 20, 
    borderBottomWidth: 1, 
    borderBottomColor: '#F0E0E5' 
  },
  iconPlaceholder: { 
    width: 50, 
    height: 50, 
    borderRadius: 25, 
    backgroundColor: '#F7A8B8' 
  },
  textContainer: { 
    marginLeft: 15, 
    flex: 1 
  },
  title: { 
    color: '#333', 
    fontWeight: 'bold', 
    fontSize: 16 
  },
  body: { 
    color: '#666', 
    marginTop: 2 
  },
  time: { 
    color: '#999', 
    fontSize: 12, 
    marginTop: 5 
  }
});