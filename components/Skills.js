import { View, Text, StyleSheet } from 'react-native';

export default function Skills() {
  return (
    <View style={styles.skillsContainer}>
      <Text style={styles.skill}>Figma</Text>
      <Text style={styles.skill}>Photoshop</Text>
      <Text style={styles.skill}>Illustrator</Text>
      <Text style={styles.skill}>Prototyping</Text>
      <Text style={styles.skill}>UI Kits</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 16,
  },
  skill: {
    backgroundColor: '#ffffffff',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
    fontSize: 14,
  },
});
