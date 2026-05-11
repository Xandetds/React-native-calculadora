import { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { PaperProvider, MD2LightTheme } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import BotaoCalculadora from './BotaoCalculadora';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [firstNumber, setFirstNumber] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecond, setWaitingForSecond] = useState(false);

  const pressNumber = (num) => {
    if (waitingForSecond) {
      setDisplay(num);
      setWaitingForSecond(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const pressOperator = (op) => {
    setFirstNumber(parseFloat(display));
    setOperator(op);
    setWaitingForSecond(true);
  };

  const pressEquals = () => {
    if (operator === null || firstNumber === null) return;
    const second = parseFloat(display);
    const resultados = {
      '+': firstNumber + second,
      '-': firstNumber - second,
      '×': firstNumber * second,
      '÷': second !== 0 ? firstNumber / second : 'Erro',
    };
    setDisplay(String(resultados[operator]));
    setFirstNumber(null);
    setOperator(null);
    setWaitingForSecond(false);
  };

  const pressDecimal = () => {
    if (waitingForSecond) {
      setDisplay('0.');
      setWaitingForSecond(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const pressClear = () => {
    setDisplay('0');
    setFirstNumber(null);
    setOperator(null);
    setWaitingForSecond(false);
  };

  return (
    <SafeAreaProvider>
      <PaperProvider theme={MD2LightTheme}>
        <SafeAreaView style={styles.safeArea}>
          <StatusBar style="light" />
          <View style={styles.container}>

            <View style={styles.display}>
              <Text style={styles.operador}>{operator ?? ''}</Text>
              <Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>
                {display}
              </Text>
            </View>

            <View style={styles.botoes}>
              <View style={styles.linha}>
                <BotaoCalculadora label="C"  type="clear"    onPress={pressClear} />
                <BotaoCalculadora label="÷"  type="operator" onPress={() => pressOperator('÷')} />
                <BotaoCalculadora label="×"  type="operator" onPress={() => pressOperator('×')} />
                <BotaoCalculadora label="-"  type="operator" onPress={() => pressOperator('-')} />
              </View>
              <View style={styles.linha}>
                <BotaoCalculadora label="7" onPress={() => pressNumber('7')} />
                <BotaoCalculadora label="8" onPress={() => pressNumber('8')} />
                <BotaoCalculadora label="9" onPress={() => pressNumber('9')} />
                <BotaoCalculadora label="+" type="operator" onPress={() => pressOperator('+')} />
              </View>
              <View style={styles.linha}>
                <BotaoCalculadora label="4" onPress={() => pressNumber('4')} />
                <BotaoCalculadora label="5" onPress={() => pressNumber('5')} />
                <BotaoCalculadora label="6" onPress={() => pressNumber('6')} />
                <BotaoCalculadora label="=" type="equal" onPress={pressEquals} />
              </View>
              <View style={styles.linha}>
                <BotaoCalculadora label="1" onPress={() => pressNumber('1')} />
                <BotaoCalculadora label="2" onPress={() => pressNumber('2')} />
                <BotaoCalculadora label="3" onPress={() => pressNumber('3')} />
                <BotaoCalculadora label="." onPress={pressDecimal} />
              </View>
              <View style={styles.linha}>
                <BotaoCalculadora label="0" onPress={() => pressNumber('0')} wide />
              </View>
            </View>

          </View>
        </SafeAreaView>
      </PaperProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1c1c1e',
  },
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 8,
  },
  display: {
    padding: 24,
    alignItems: 'flex-end',
  },
  operador: {
    fontSize: 28,
    color: '#ff9f0a',
    marginBottom: 4,
  },
  displayText: {
    fontSize: 80,
    color: '#ffffff',
    fontWeight: '200',
  },
  botoes: {
    paddingBottom: 8,
  },
  linha: {
    flexDirection: 'row',
    marginBottom: 4,
  },
});
