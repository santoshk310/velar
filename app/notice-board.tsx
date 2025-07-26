import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function NoticeBoardScreen() {
  const notices = [
    {
      title: 'Withdraw Information',
      points: [
        'If Users Entered Wrong Bank Details DHANVARSH Is Not Responsible.',
        'Before Requesting Withdraw Re-check Your Bank Details.',
        'After Withdraw Request If There ls No Vaild Wallet Balance The Request Will Be Auto Declined.',
      ]
    },
    {
      title: 'Unfair - Bets',
      points: [
        'If Admin Found Any Unfair-bets, Blocking Of Digits, Canning Or Match Fix Bets.',
        'Admin Has All Rights To Take Necessary Actions To Block The User'
      ]
    },
    {
      title: 'Cheating - Bets',
      points: [
        'If Admin Found Any Cheating, Hacking Phishing.',
        'Admin Has All Rights To Take Necessary Actions To Block The User.'
      ]
    }
  ];

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}>
          <Feather name="arrow-left" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Notice Board</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.noticeCard}>
          {notices.map((section, index) => (
            <View key={index} style={styles.section}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              {section.points.map((point, pointIndex) => (
                <View key={pointIndex} style={styles.bulletPoint}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>{point}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E31E24',
  },
  headerContainer: {
    padding: 25,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 15,
  },
  headerText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
  },
  noticeCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: '#eee',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
  },
  bulletPoint: {
    flexDirection: 'row',
    marginBottom: 8,
    paddingRight: 10,
  },
  bullet: {
    marginRight: 10,
    fontSize: 16,
    color: '#666',
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#666',
  },
});
