import { useMemo } from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';

interface Lycee {
 nom_etablissement: string;
 libelle: string;
 code_postal: string;
 code_uai: string;
 code_academie: string;
 statut: string;
 academie: string;
}

const lyceesData: Lycee[] = require('../assets/data/lycee-donnees-generale-v1.json');

export default function LyceesPrivesIdf() {
 const lycees = useMemo(
   () => lyceesData.filter((l: Lycee) => ['001','024','025'].includes(l.code_academie) && l.statut === 'privé'),
   []
 );

 const renderItem = ({ item }: { item: Lycee }) => (
   <View style={styles.row}>
     <Text style={styles.nom}>{item.nom_etablissement}</Text>
     <Text style={styles.info}>{item.academie}</Text>
   </View>
 );

 return (
   <View style={styles.container}>
     <View style={styles.header}>
       <Text style={styles.headerTitle}>Lycées Privés IDF</Text>
       <View style={styles.statsContainer}>
         <View style={styles.statBox}>
           <Text style={styles.statNumber}>{lycees.length}</Text>
           <Text style={styles.statLabel}>établissements</Text>
         </View>
       </View>
     </View>
     <FlatList data={lycees} keyExtractor={(item: Lycee) => item.code_uai} renderItem={renderItem} />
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
  statsContainer: {
    display: 'none',
  },
  statBox: {
    display: 'none',
  },
  statNumber: {
    display: 'none',
  },
  statLabel: {
    display: 'none',
  },
  row: {
    marginHorizontal: 12,
    marginVertical: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  rowLeft: {
    justifyContent: 'center',
    marginRight: 12,
  },
  badge: {
    fontSize: 20,
  },
  rowContent: {
    flex: 1,
  },
  nom: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 3,
  },
  academie: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '400',
  },
  info: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  localite: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '400',
  },
});
