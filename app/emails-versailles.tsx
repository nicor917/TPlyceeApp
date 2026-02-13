import { useMemo } from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';

interface Lycee {
 nom_etablissement: string;
 code_uai: string;
 code_academie: string;
 mail?: string;
}

const lyceesData: Lycee[] = require('../assets/data/lycee-donnees-generale-v1.json');

export default function EmailsVersailles() {
 const lycees = useMemo(() => lyceesData.filter((l: Lycee) => l.code_academie === '025' && l.mail), []);

 const renderItem = ({ item }: { item: Lycee }) => (
   <View style={styles.row}>
     <Text style={styles.schoolName}>{item.nom_etablissement}</Text>
     <Text style={styles.mail}>{item.mail}</Text>
   </View>
 );

 return (
   <View style={styles.container}>
     <View style={styles.header}>
       <Text style={styles.headerTitle}>E-mails Versailles</Text>
       <Text style={styles.subtitle}>{lycees.length} contacts disponibles</Text>
     </View>
     <FlatList
       data={lycees}
       keyExtractor={(item: Lycee) => item.code_uai}
       renderItem={renderItem}
     />
   </View>
 );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#CBD5E1',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '400',
  },
  row: {
    marginHorizontal: 12,
    marginVertical: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#CBD5E1',
  },
  schoolName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 3,
  },
  mail: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '400',
  },
});
