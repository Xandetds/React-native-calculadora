import { StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';

const CORES = {
  number: '#333333',
  operator: '#ff9f0a',
  equal: '#34c759',
  clear: '#a5a5a5',
};

export default function BotaoCalculadora({ label, onPress, type = 'number', wide = false }) {
  return (
    <Button
      mode="contained"
      onPress={onPress}
      buttonColor={CORES[type]}
      textColor="#ffffff"
      style={[styles.botao, wide && styles.wide]}
      labelStyle={styles.label}
      contentStyle={styles.content}
    >
      {label}
    </Button>
  );
}

const styles = StyleSheet.create({
  botao: {
    margin: 4,
    flex: 1,
    borderRadius: 12,
  },
  wide: {
    flex: 2,
  },
  content: {
    height: 64,
  },
  label: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});
