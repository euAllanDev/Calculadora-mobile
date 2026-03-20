import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from './utils/colors';

export default function Display({ expression, result }) {
  const fontSize = result.length > 9 ? 40 : result.length > 6 ? 52 : 68;

  return (
    <View style={styles.container}>
      <Text style={styles.expression} numberOfLines={1}>
        {expression || ' '}
      </Text>
      <Text style={[styles.result, { fontSize }]} numberOfLines={1} adjustsFontSizeToFit>
        {result || '0'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  expression: {
    fontSize: 18,
    color: colors.displaySub,
    marginBottom: 4,
    letterSpacing: 0.2,
  },
  result: {
    fontWeight: '300',
    color: colors.displayMain,
    letterSpacing: -1.5,
    lineHeight: 72,
  },
});