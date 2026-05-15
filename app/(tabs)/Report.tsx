import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useTheme } from '../../context/ThemeContext';


 const WeeklyReport = () => {
  const router = useRouter();
  const { theme } = useTheme();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.replace('/Account')}>
          <Ionicons name="chevron-back" size={32} color={theme.icon} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.headerText }]}>Weekly Summary Report</Text>
      </View>

      {/* 1. Performance Score Card */}
      <View style={styles.card}>
        <Text style={styles.title}>Efficiency Score</Text>
        <Text style={styles.score}>85%</Text>
        <Text style={styles.subtext}>Environmental stability reached this week.</Text>
      </View>

      {/* 2. Temperature Trend Chart */}
      <View style={styles.card}>
        <Text style={styles.title}>Temp Stability (7 Days)</Text>
        <LineChart
          data={{
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{ data: [30, 31, 30.5, 29, 31, 32, 31] }]
          }}
          width={320} height={180}
          chartConfig={{ backgroundColor: '#ffffff', color: (opacity=1) => `rgba(0, 0, 0, ${opacity})` }}
        />
      </View>

      {/* 3. Behavioral Summary */}
      <View style={styles.card}>
        <Text style={styles.title}>Piglet Activity</Text>
        <Text>Scatter State: 88%</Text>
        <Text>Huddle State: 12%</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  backButton: {
    marginRight: 10,
  },
  headerTitle: {
    fontFamily: 'SF-Pro-Bold',
    fontSize: 28,
  },
  container: { 
    flex: 1, 
    paddingTop: 70, 
    backgroundColor: '#FCEBF0', 
    padding: 20 
},
  header: { 
    fontSize: 30, 
    fontWeight: 'bold', 
    marginBottom: 20, 
    flexDirection: 'row' 
},
  card: { 
    backgroundColor: '#fff', 
    padding: 20, 
    borderRadius: 10, 
    marginBottom: 15 
},
  title: { 
    fontSize: 16, 
    fontWeight: '600' 
},
  score: { 
    fontSize: 32, 
    fontWeight: 'bold', 
    color: '#2ecc71' 
},
  subtext: { 
    fontSize: 14, 
    color: '#666', 
    marginTop: 5 
}
});

export default WeeklyReport;