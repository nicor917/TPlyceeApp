import { Link } from 'expo-router';
import { StyleSheet, Text, View, ScrollView } from 'react-native';

const COLORS = {
  primary: '#0e8f7e',
  secondary: '#40a1b9',
  accent: '#10B981',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  text: '#1F2937',
  textLight: '#6B7280',
  border: '#E5E7EB',
};

export default function Accueil() {
  return (
    <ScrollView style={styles.scrollView}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.subtitle}>Plusieurs listes des lycées IDF</Text>
        </View>

        <View style={styles.linksContainer}>
          <Link href="/lycees-creteil" asChild>
            <View style={styles.linkCard}>
              <View style={[styles.icon, { backgroundColor: '#DDD6FE' }]}>
                <Text style={styles.iconText}>🏫</Text>
              </View>
              <View style={styles.linkContent}>
                <Text style={styles.linkTitle}>Lycées de Créteil</Text>
                <Text style={styles.linkDesc}>Académie de Créteil</Text>
              </View>
            </View>
          </Link>

          <Link href="/lycees-prives-idf" asChild>
            <View style={styles.linkCard}>
              <View style={[styles.icon, { backgroundColor: '#DBEAFE' }]}>
                <Text style={styles.iconText}>🎓</Text>
              </View>
              <View style={styles.linkContent}>
                <Text style={styles.linkTitle}>Lycées Privés IDF</Text>
                <Text style={styles.linkDesc}>Région parisienne</Text>
              </View>
            </View>
          </Link>

          <Link href="/types-lycees" asChild>
            <View style={styles.linkCard}>
              <View style={[styles.icon, { backgroundColor: '#FEE2E4' }]}>
                <Text style={styles.iconText}>📊</Text>
              </View>
              <View style={styles.linkContent}>
                <Text style={styles.linkTitle}>Types de Lycées</Text>
                <Text style={styles.linkDesc}>Privés, Public, Polyvalent</Text>
              </View>
            </View>
          </Link>

          <Link href="/emails-versailles" asChild>
            <View style={styles.linkCard}>
              <View style={[styles.icon, { backgroundColor: '#DCFCE7' }]}>
                <Text style={styles.iconText}>✉️</Text>
              </View>
              <View style={styles.linkContent}>
                <Text style={styles.linkTitle}>E-mails Versailles</Text>
                <Text style={styles.linkDesc}>Contact des établissements</Text>
              </View>
            </View>
          </Link>

          <Link href="/nombre-par-academie" asChild>
            <View style={styles.linkCard}>
              <View style={[styles.icon, { backgroundColor: '#FEF3C7' }]}>
                <Text style={styles.iconText}>📈</Text>
              </View>
              <View style={styles.linkContent}>
                <Text style={styles.linkTitle}>Lycées par Académie</Text>
                <Text style={styles.linkDesc}>Triés dans l'IDF</Text>
              </View>
            </View>
          </Link>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textLight,
    fontWeight: '500',
  },
  linksContainer: {
    gap: 12,
  },
  linkCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  icon: {
    width: 50,
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconText: {
    fontSize: 24,
  },
  linkContent: {
    flex: 1,
  },
  linkTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  linkDesc: {
    fontSize: 12,
    color: COLORS.textLight,
    fontWeight: '500',
  },
});
