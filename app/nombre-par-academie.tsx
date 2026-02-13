import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Lycee {
 code_academie: string;
}

const lyceesData: Lycee[] = require('../assets/data/lycee-donnees-generale-v1.json');

export default function NombreParAcademie() {
 const counts = useMemo(() => {
   const acc: Record<string, number> = { '001': 0, '024': 0, '025': 0 };
   lyceesData.forEach((l: Lycee) => { if (l.code_academie in acc) acc[l.code_academie]++; });
   return [
     { nom: 'Paris', n: acc['001'] },
     { nom: 'Créteil', n: acc['024'] },
     { nom: 'Versailles', n: acc['025'] },
   ];
 }, []);

 return (
   <View style={styles.container}>
     <View style={styles.header}>
       <Text style={styles.title}>Distribution par Académie</Text>
     </View>
     <View style={styles.itemsContainer}>
       {counts.map((c) => (
         <View key={c.nom} style={styles.item}>
           <View style={styles.itemContent}>
             <Text style={styles.academyName}>{c.nom}</Text>
             <Text style={styles.count}>{c.n} lycées</Text>
           </View>
         </View>
       ))}
     </View>
   </View>
 );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#36097e' },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#F1F5F9',
    borderBottomWidth: 1,
    borderBottomColor: '#CBD5E1',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: '#0F172A',
  },
  itemsContainer: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
  },
  item: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 6,
    borderLeftWidth: 3,
    borderLeftColor: '#64748B',
  },
  icon: {
    fontSize: 24,
    marginRight: 12,
    display: 'none',
  },
  itemContent: {
    flex: 1,
  },
  academyName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  count: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
  },
});
