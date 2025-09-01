import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Text, Avatar } from 'react-native-paper';
import { Producer } from '../types';
import { Colors } from '../constants/colors';
import CertificationBadge from './CertificationBadge';

interface ProducerCardProps {
  producer: Producer;
  onPress: () => void;
}

const ProducerCard: React.FC<ProducerCardProps> = ({ producer, onPress }) => {
  const getInitials = (name: string) => {
    const parts = name.split(' ');
    return parts.map(part => part[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <Card style={styles.card}>
        <Card.Content style={styles.content}>
          <View style={styles.leftSection}>
            <Avatar.Text
              size={48}
              label={getInitials(producer.name)}
              style={styles.avatar}
            />
          </View>
          
          <View style={styles.middleSection}>
            <Text style={styles.name}>{producer.name}</Text>
            <Text style={styles.id}>ID: {producer.id}</Text>
            <View style={styles.badges}>
              {producer.certifications
                .filter(cert => cert.isActive)
                .map(cert => (
                  <CertificationBadge key={cert.id} type={cert.type} />
                ))}
            </View>
          </View>
          
          <View style={styles.rightSection}>
            <Text style={styles.arrow}>›</Text>
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    elevation: 2,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftSection: {
    marginRight: 12,
  },
  avatar: {
    backgroundColor: Colors.primary,
  },
  middleSection: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  id: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  rightSection: {
    paddingLeft: 12,
  },
  arrow: {
    fontSize: 24,
    color: Colors.textSecondary,
  },
});

export default ProducerCard;