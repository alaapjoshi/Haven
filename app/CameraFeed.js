import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { getDownloadURL, listAll, ref } from 'firebase/storage';
import { storage } from './firebaseConfig';
import { colors, panelStyles, radius, spacing } from './theme';

export default function CameraFeed() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchImages() {
      const storageRef = ref(storage, '');
      try {
        const { items } = await listAll(storageRef);
        setImages(await Promise.all(items.map((item) => getDownloadURL(item))));
      } catch (error) {
        console.error('Error fetching images:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchImages();
  }, []);

  if (loading || images.length === 0) {
    return (
      <View style={panelStyles.centered}>
        {loading ? (
          <ActivityIndicator size="large" color={colors.accent} />
        ) : (
          <Text style={panelStyles.mutedText}>No images found</Text>
        )}
      </View>
    );
  }

  return (
    <FlatList
      style={panelStyles.content}
      data={images}
      keyExtractor={(url) => url}
      renderItem={({ item }) => <Image style={styles.image} source={{ uri: item }} />}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: radius,
    marginBottom: spacing.small,
  },
});
