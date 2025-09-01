import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Chip } from 'react-native-paper';
import { CertificationType } from '../types';
import { Colors } from '../constants/colors';

interface CertificationBadgeProps {
  type: CertificationType;
  style?: any;
}

const CertificationBadge: React.FC<CertificationBadgeProps> = ({ type, style }) => {
  const getColor = () => {
    switch (type) {
      case CertificationType.FAIRTRADE:
        return Colors.fairtrade;
      case CertificationType.ORGANIC:
        return Colors.organic;
      case CertificationType.RAINFOREST:
        return Colors.rainforest;
      case CertificationType.ORDINAIRE:
      default:
        return Colors.ordinaire;
    }
  };

  return (
    <Chip
      style={[styles.chip, { backgroundColor: getColor() }, style]}
      textStyle={styles.chipText}
    >
      {type}
    </Chip>
  );
};

const styles = StyleSheet.create({
  chip: {
    height: 24,
    marginRight: 4,
  },
  chipText: {
    fontSize: 11,
    color: 'white',
  },
});

export default CertificationBadge;