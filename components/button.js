import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from './utils/colors';

export default function Button({ label, onPress, type = 'default', wide = false }) {
  return (
    <TouchableOpacity
      style={[
        styles.btn,
        styles[type],
        wide && styles.wide,
      ]}
      onPress={() => onPress(label)}
      activeOpacity={0.6}
    >
      <Text style={[styles.label, styles[`label_${type}`]]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const SIZE = 76;
const GAP  = 10;

const styles = StyleSheet.create({
  btn: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.numberBtn,
    // sombra sutil iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 1,
  },
  wide: {
    width: SIZE * 2 + GAP,
    borderRadius: SIZE / 2,
    alignItems: 'flex-start',
    paddingLeft: 28,
  },

  special: {
    backgroundColor: colors.specialBtn,
    shadowOpacity: 0,
  },
  operator: {
    backgroundColor: colors.operatorBtn,
    shadowOpacity: 0,
  },

 
  label: {
    fontSize: 24,
    fontWeight: '400',
    color: colors.numberText,
  },
  label_special: {
    fontSize: 20,
    fontWeight: '500',
    color: colors.specialText,
  },
  label_operator: {
    fontSize: 28,
    fontWeight: '400',
    color: colors.operatorText,
  },
});