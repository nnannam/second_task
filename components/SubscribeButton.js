import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function SubscribeButton() {
  return (
    <TouchableOpacity style={styles.button}>
      <Text style={styles.buttonText}>Связаться</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#832746',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginTop: 8,
  },
  buttonText: {
    color: '#fecfef',
    fontWeight: '600',
    fontSize: 16,
  },
});
