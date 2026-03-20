import React, { useState } from 'react';
import {
  View, StyleSheet, StatusBar, SafeAreaView,
} from 'react-native';
import Button from './components/button';
import Display from './components/Display';
import { calculate } from './components/utils/calculate';
import { colors } from './components/utils/colors';

const ROWS = [
  [
    { label: 'AC', type: 'special' },
    { label: '+/-', type: 'special' },
    { label: '%', type: 'special' },
    { label: '÷', type: 'operator' },
  ],
  [
    { label: '7' }, { label: '8' }, { label: '9' },
    { label: '×', type: 'operator' },
  ],
  [
    { label: '4' }, { label: '5' }, { label: '6' },
    { label: '-', type: 'operator' },
  ],
  [
    { label: '1' }, { label: '2' }, { label: '3' },
    { label: '+', type: 'operator' },
  ],
  [
    { label: '0', wide: true },
    { label: '.' },
    { label: '=', type: 'operator' },
  ],
];

export default function App() {
  const [display, setDisplay]       = useState('0');
  const [expression, setExpression] = useState('');
  const [firstValue, setFirstValue] = useState('');
  const [operator, setOperator]     = useState('');
  const [waiting, setWaiting]       = useState(false);

  function handlePress(label) {
    if (label === 'AC') {
      setDisplay('0'); setExpression('');
      setFirstValue(''); setOperator(''); setWaiting(false);
      return;
    }
    if (label === '+/-') {
      setDisplay((parseFloat(display) * -1).toString()); return;
    }
    if (label === '%') {
      setDisplay((parseFloat(display) / 100).toString()); return;
    }
    if (['+', '-', '×', '÷'].includes(label)) {
      setFirstValue(display);
      setOperator(label);
      setExpression(`${display} ${label}`);
      setWaiting(true); return;
    }
    if (label === '=') {
      if (!operator || !firstValue) return;
      const result = calculate(firstValue, operator, display);
      setExpression(`${firstValue} ${operator} ${display} =`);
      setDisplay(result);
      setFirstValue(''); setOperator(''); setWaiting(false); return;
    }
    if (label === '.') {
      if (display.includes('.')) return;
      setDisplay(display + '.'); return;
    }
    const val = waiting ? label : (display === '0' ? label : display + label);
    setDisplay(val);
    setWaiting(false);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <View style={styles.container}>
        <Display expression={expression} result={display} />
        <View style={styles.pad}>
          {ROWS.map((row, i) => (
            <View key={i} style={styles.row}>
              {row.map((btn) => (
                <Button
                  key={btn.label}
                  label={btn.label}
                  type={btn.type || 'default'}
                  wide={btn.wide || false}
                  onPress={handlePress}
                />
              ))}
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
  },
  pad: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});