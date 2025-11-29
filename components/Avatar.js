import { Image, StyleSheet } from 'react-native';

export default function Avatar() {
  return (
    <Image
      style={styles.avatar}
      source={{ uri: 'https://i.pravatar.cc/150?img=8' }}
    />
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
});
