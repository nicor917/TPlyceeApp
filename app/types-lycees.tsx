import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Lycee {
 sigle_uai: string;
}

const lyceesData: Lycee[] = require('../assets/data/lycee-donnees-generale-v1.json');

export default function TypesLycees() {
 const counts = useMemo(() => {
   const acc: Record<string, number> = { 'LP PR': 0, 'LPO': 0, 'LGT': 0 };
   lyceesData.forEach((l: Lycee) => {
     if (l.sigle_uai === 'LP PR' || l.sigle_uai === 'LPO' || l.sigle_uai === 'LGT') acc[l.sigle_uai]++;
   });
   return acc;
 }, []);

 const typeInfo = [
   {
     type: 'LP PR',
     label: 'Lycée Professionnel Privé',
     count: counts['LP PR'],
   },
   {
     type: 'LPO',
     label: 'Lycée Polyvalent',
     count: counts['LPO'],
   },
   {
     type: 'LGT',
     label: 'Lycée Général',
     count: counts['LGT'],
   },
 ];

 return (
   <View style={styles.container}>
     <View style={styles.header}>
       <Text style={styles.title}>Répartition par Type</Text>
     </View>
     <View style={styles.itemsContainer}>
       {typeInfo.map((info) => (
         <View key={info.type} style={styles.item}>
           <Text style={styles.typeLabel}>
             {info.type}
           </Text>
           <Text style={styles.typeFullName}>{info.label}</Text>
           <Text style={styles.countBadge}>{info.count}</Text>
         </View>
       ))}
     </View>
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
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '400',
  },
  itemsContainer: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
  },
  item: {
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#64748B',
  },
  cardHeader: {
    borderBottomWidth: 2,
    paddingBottom: 12,
    marginBottom: 12,
  },
  typeLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
    color: '#111827',
  },
  typeFullName: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '400',
    marginBottom: 6,
  },
  countBadge: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  countText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
