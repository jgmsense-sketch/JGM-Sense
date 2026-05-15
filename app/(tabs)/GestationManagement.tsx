import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

interface PigRecord {
  id: number;
  name: string;
  insDate: string;
  status: string;
  moveDate: string;
  farrowDate: string;
}

export default function GestationManagement() {
  const router = useRouter();
  const [viewMode, setViewMode] = useState<'list' | 'input'>('list');
  const [expandedPig, setExpandedPig] = useState<number | null>(null);

  // 1. INITIALIZE STATE WITH YOUR DATA
  const [pigRecords, setPigRecords] = useState<PigRecord[]>([
    { id: 1, name: "Pig 1", insDate: "01/10/26", status: "Confirmed", moveDate: "05/01/26", farrowDate: "05/08/26" },
    { id: 2, name: "Pig 2", insDate: "02/15/26", status: "Confirmed", moveDate: "06/07/26", farrowDate: "06/14/26" },
    { id: 3, name: "Pig 3", insDate: "03/01/26", status: "Pending", moveDate: "06/21/26", farrowDate: "06/28/26" },
    { id: 4, name: "Pig 4", insDate: "04/24/26", status: "Confirmed", moveDate: "08/13/26", farrowDate: "08/20/26" },
  ]);

  // 2. STATE FOR INPUT FIELDS
  const [newName, setNewName] = useState('');
  const [newInsDate, setNewInsDate] = useState('');

  // 3. FUNCTION TO HANDLE SAVE
  const handleSave = () => {
    if (newName.trim() === '' || newInsDate.trim() === '') return;

    const newRecord: PigRecord = {
      id: Date.now(), // Unique ID
      name: newName,
      insDate: newInsDate,
      status: "Pending", // Default status
      moveDate: "TBD",   // Placeholder
      farrowDate: "TBD"  // Placeholder
    };

    setPigRecords([...pigRecords, newRecord]); // Add to list
    setNewName(''); // Clear inputs
    setNewInsDate('');
    setViewMode('list'); // Go back to list
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Sow Gestation{"\n"}Management</Text>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={require('./Pig.png')} 
          style={styles.mainIllustration}
          resizeMode="contain"
        />

        {viewMode === 'input' ? (
          <View style={styles.formContainer}>
            <View style={styles.formHeader}>
              <Text style={styles.formHeaderText}>Add New Record</Text>
            </View>
            <View style={styles.inputBody}>
              <TextInput 
                placeholder="Name" 
                style={styles.input} 
                placeholderTextColor="#999" 
                value={newName}
                onChangeText={setNewName}
              />
              <TextInput 
                placeholder="Insemination Date (MM/DD/YY)" 
                style={styles.input} 
                placeholderTextColor="#999" 
                value={newInsDate}
                onChangeText={setNewInsDate}
              />
              
              <View style={styles.formActions}>
                <TouchableOpacity style={styles.saveButtonInner} onPress={handleSave}>
                  <Text style={styles.saveButtonText}>Save</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.cancelButton} onPress={() => setViewMode('list')}>
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.listContainer}>
            {pigRecords.map((pig) => (
              <View key={pig.id} style={styles.accordionItem}>
                <TouchableOpacity
                  style={styles.accordionHeader}
                  onPress={() => setExpandedPig(expandedPig === pig.id ? null : pig.id)}
                >
                  <Text style={styles.accordionTitle}>{pig.name}</Text>
                  <Ionicons
                    name={expandedPig === pig.id ? "chevron-up" : "chevron-down"}
                    size={24}
                    color="#FFF"
                  />
                </TouchableOpacity>

                {expandedPig === pig.id && (
                  <View style={styles.accordionBody}>
                    <View style={styles.dataRow}>
                      <Text style={styles.label}>Name:</Text>
                      <Text style={styles.value}>{pig.name}</Text>
                    </View>
                    <View style={styles.dataRow}>
                      <Text style={styles.label}>Insemination Date:</Text>
                      <Text style={styles.valueHighlight}>{pig.insDate}</Text>
                    </View>
                    <View style={styles.dataRow}>
                      <Text style={styles.label}>Pregnancy Status:</Text>
                      <Text style={styles.valueHighlight}>{pig.status}</Text>
                    </View>
                    <View style={styles.dataRow}>
                      <Text style={styles.label}>Movement Date:</Text>
                      <Text style={styles.valueHighlight}>{pig.moveDate}</Text>
                    </View>
                    <View style={styles.dataRow}>
                      <Text style={styles.label}>Farrowing Date:</Text>
                      <Text style={styles.valueFarrowing}>{pig.farrowDate}</Text>
                    </View>
                  </View>
                )}
              </View>
            ))}

            <TouchableOpacity
              style={styles.addRecordBtn}
              onPress={() => setViewMode('input')}
            >
              <Text style={styles.buttonText}>Add New Record</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ... styles remain exactly as you have them

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDE9EF'
  },
  scrollContent: {
    paddingHorizontal: 25,
    alignItems: 'center',
    paddingBottom: 100 // Reduced this since we aren't hovering over it anymore
  },
  mainIllustration: {
    width: '100%',
    height: 220,
    marginVertical: 10
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 25,
    marginBottom: 10
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#000',
    lineHeight: 34
  },
  listContainer: {
    width: '100%'
  },
  accordionItem: {
    backgroundColor: '#B68A8A',
    borderRadius: 20,
    marginBottom: 15,
    paddingHorizontal: 20,
    paddingVertical: 15
  },
  accordionHeader: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center' 
  },
  accordionTitle: { 
    color: '#ffffff', 
    fontSize: 20, 
    fontWeight: 'bold' 
  },
  accordionBody: { 
    backgroundColor: '#FFF', 
    borderRadius: 20, 
    marginTop: 10, 
    padding: 15 
  },
  dataRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 5 
  },
  label: { color: '#666', fontSize: 14 },
  value: { color: '#B68A8A', fontWeight: 'bold' },
  valueHighlight: { color: '#8B4513', fontWeight: 'bold' },
  valueFarrowing: { color: '#2E8B57', fontWeight: 'bold' },
  
  formContainer: {
    width: '100%',
    backgroundColor: '#B68A8A',
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20
  },
  formHeader: {
    paddingVertical: 20,
    alignItems: 'center'
  },
  formHeaderText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold'
  },
  inputBody: {
    padding: 20,
    alignItems: 'center'
  },
  input: {
    backgroundColor: '#FFF',
    width: '100%',
    height: 50,
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 15
  },
  formActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 5
  },
  saveButtonInner: {
    backgroundColor: '#8B6B6B',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 20
  },
  saveButtonText: {
    color: '#FFF',
    fontWeight: 'bold'
  },
  cancelButton: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FFF'
  },
  cancelButtonText: {
    color: '#FFF'
  },
  // NEW STYLE FOR BUTTON IN LIST
  addRecordBtn: {
    backgroundColor: '#B68A8A',
    height: 60,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    width: '100%',
    // Shadow for depth
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16
  }
});