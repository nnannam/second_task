import { View, Text, StyleSheet } from 'react-native';

export default function Info() {
  return (
    <View style={styles.textContainer}>
      <Text style={styles.name}>Михаил Смирнов</Text>
      <Text style={styles.title}>UI/UX Designer</Text>
      <Text style={styles.email}>michaelsmi@gmail.com</Text>
      <Text style={styles.bio}>
        Люблю создавать удобные и красивые интерфейсы. Работаю с мобильными приложениями и веб-дизайном.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  textContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    color: '#3f3f3fff',
  },
  email: {
    color: 'blue',
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: '#3f3f3fff',
    textAlign: 'center',
  },
});
