import { useMemo } from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';

interface Lycee {
 nom_etablissement: string;
 libelle: string;
 code_postal: string;
 adresse_postale?: string;
 code_uai: string;
 code_academie: string;
}

const lyceesData: Lycee[] = require('../assets/data/lycee-donnees-generale-v1.json');

export default function LyceesCreteil() {
 const lycees = useMemo(() => lyceesData.filter((l: Lycee) => l.code_academie === '024'), []);

 const renderItem = ({ item }: { item: Lycee }) => (
   <View style={styles.card}>
     <Text style={styles.nom}>{item.nom_etablissement}</Text>
     <Text style={styles.info}>{item.libelle} {item.code_postal}</Text>
     {item.adresse_postale && <Text style={styles.adresse}>{item.adresse_postale}</Text>}
   </View>
 );

 return (
   <View style={styles.container}>
     <View style={styles.header}>
       <Text style={styles.headerTitle}>Académie de Créteil</Text>
       <Text style={styles.headerSubtitle}>{lycees.length} établissements</Text>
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
  headerSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '400',
  },
  card: {
    marginHorizontal: 12,
    marginVertical: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#64748B',
  },
  nom: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  info: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  adresse: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 4,
    fontStyle: 'italic',
  },
});
