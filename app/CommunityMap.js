import React from 'react';
import { StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { colors } from './theme';

const neighbors = [
  { title: 'Neighbor 1', latitude: 40.47333, longitude: -74.67519 },
  { title: 'Neighbor 2', latitude: 40.47717, longitude: -74.67131 },
  { title: 'Neighbor 3', latitude: 40.47784, longitude: -74.67329 },
  { title: 'Neighbor 4', latitude: 40.47830, longitude: -74.67104 },
  { title: 'Neighbor 5', latitude: 40.48380, longitude: -74.66115 },
];

export default function CommunityMap() {
  return (
    <MapView
      style={styles.map}
      initialRegion={{
        latitude: 40.47503,
        longitude: -74.67353,
        latitudeDelta: 1,
        longitudeDelta: 1,
      }}
    >
      {neighbors.map(({ title, latitude, longitude }) => (
        <Marker
          key={title}
          coordinate={{ latitude, longitude }}
          title={title}
          description="Click on this to see cameras and trip activity"
          pinColor={colors.accent}
        />
      ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});
