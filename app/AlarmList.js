import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from './firebaseConfig';
import { colors, panelStyles, spacing } from './theme';

export default function AlarmList() {
  const [loading, setLoading] = useState(true);
  const [alarms, setAlarms] = useState([]);

  useEffect(() => {
    async function fetchAlarms() {
      try {
        const snapshot = await getDocs(collection(db, 'COLLECTION_TO_ADD_TO'));
        setAlarms(snapshot.docs.map((doc) => ({ id: doc.id, datetime: doc.data().datetime })));
      } catch (error) {
        console.error('Error fetching alarms:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchAlarms();
  }, []);

  if (loading || alarms.length === 0) {
    return (
      <View style={panelStyles.centered}>
        {loading ? (
          <ActivityIndicator size="large" color={colors.accent} />
        ) : (
          <Text style={panelStyles.mutedText}>No data available</Text>
        )}
      </View>
    );
  }

  return (
    <FlatList
      style={panelStyles.content}
      data={alarms}
      keyExtractor={(alarm) => alarm.id}
      renderItem={({ item }) => (
        <View style={styles.alarm}>
          <Text style={panelStyles.text}>{`ID: ${item.id}`}</Text>
          <Text style={panelStyles.mutedText}>{`Datetime: ${item.datetime}`}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  alarm: {
    padding: spacing.small,
  },
});
