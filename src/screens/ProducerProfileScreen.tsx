import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Card, Text, Avatar, List, Divider, IconButton, FAB, Chip } from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ProducerProfileScreenNavigationProp, ProducerProfileRouteProp } from '../navigation/types';
import { Colors } from '../constants/colors';
import { Producer } from '../types';
import { ProducerService } from '../services/producer';
import CertificationBadge from '../components/CertificationBadge';

const ProducerProfileScreen: React.FC = () => {
  const navigation = useNavigation<ProducerProfileScreenNavigationProp>();
  const route = useRoute<ProducerProfileRouteProp>();
  const { producerId } = route.params;
  
  const [producer, setProducer] = useState<Producer | null>(null);

  useEffect(() => {
    loadProducer();
  }, [producerId]);

  useEffect(() => {
    if (producer) {
      navigation.setOptions({
        title: producer.name,
        headerRight: () => (
          <IconButton
            icon="pencil"
            onPress={() => Alert.alert('Edit', 'Edit producer functionality coming soon')}
          />
        ),
      });
    }
  }, [producer, navigation]);

  const loadProducer = () => {
    const producerData = ProducerService.getProducerById(producerId);
    setProducer(producerData);
  };

  if (!producer) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Chargement...</Text>
      </View>
    );
  }

  const getInitials = (name: string) => {
    const parts = name.split(' ');
    return parts.map(part => part[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.headerCard}>
        <Card.Content style={styles.headerContent}>
          <Avatar.Text
            size={80}
            label={getInitials(producer.name)}
            style={styles.avatar}
          />
          <Text style={styles.name}>{producer.name}</Text>
          <Text style={styles.id}>ID: {producer.id}</Text>
          <Text style={styles.phone}>{producer.phoneNumber}</Text>
        </Card.Content>
      </Card>

      <Card style={styles.section}>
        <Card.Title title="Certifications" />
        <Card.Content>
          {producer.certifications.length > 0 ? (
            producer.certifications.map((cert) => (
              <View key={cert.id} style={styles.certificationItem}>
                <View style={styles.certificationRow}>
                  <CertificationBadge type={cert.type} />
                  <View style={styles.certificationDetails}>
                    <Text style={styles.certificationStatus}>
                      {cert.isActive ? 'Active' : 'Inactive'}
                    </Text>
                    <Text style={styles.certificationDate}>
                      Valide jusqu'au: {new Date(cert.validUntil).toLocaleDateString('fr-FR')}
                    </Text>
                  </View>
                </View>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>Aucune certification</Text>
          )}
        </Card.Content>
      </Card>

      <Card style={styles.section}>
        <Card.Title 
          title="Parcelles" 
          right={(props) => (
            <Text style={styles.parcelCount}>
              {producer.parcels.length} parcelle{producer.parcels.length > 1 ? 's' : ''}
            </Text>
          )}
        />
        <Card.Content>
          {producer.parcels.length > 0 ? (
            producer.parcels.map((parcel) => (
              <List.Item
                key={parcel.id}
                title={`Parcelle ${parcel.id}`}
                description={`${parcel.area} ${parcel.unit} - Cartographiée le ${new Date(parcel.mappedDate).toLocaleDateString('fr-FR')}`}
                left={props => <List.Icon {...props} icon="map-marker" />}
                onPress={() => Alert.alert('Parcelle', 'View parcel details coming soon')}
              />
            ))
          ) : (
            <Text style={styles.emptyText}>Aucune parcelle cartographiée</Text>
          )}
        </Card.Content>
      </Card>

      <Card style={styles.section}>
        <Card.Title title="Informations" />
        <Card.Content>
          <List.Item
            title="Date de création"
            description={new Date(producer.createdAt).toLocaleDateString('fr-FR')}
            left={props => <List.Icon {...props} icon="calendar" />}
          />
          <Divider />
          <List.Item
            title="Dernière mise à jour"
            description={new Date(producer.updatedAt).toLocaleDateString('fr-FR')}
            left={props => <List.Icon {...props} icon="update" />}
          />
        </Card.Content>
      </Card>

      <View style={styles.bottomSpacing} />

      <FAB
        icon="map"
        style={styles.fab}
        onPress={() => navigation.navigate('ParcelMapping', { producerId: producer.id })}
        label="Cartographier parcelle"
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCard: {
    margin: 16,
    elevation: 2,
  },
  headerContent: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  avatar: {
    backgroundColor: Colors.primary,
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  id: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  phone: {
    fontSize: 16,
    color: Colors.text,
  },
  section: {
    marginHorizontal: 16,
    marginBottom: 16,
    elevation: 2,
  },
  certificationItem: {
    marginBottom: 12,
  },
  certificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  certificationDetails: {
    marginLeft: 12,
    flex: 1,
  },
  certificationStatus: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.success,
  },
  certificationDate: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  parcelCount: {
    marginRight: 16,
    color: Colors.textSecondary,
  },
  emptyText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontStyle: 'italic',
  },
  bottomSpacing: {
    height: 80,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.primary,
  },
});

export default ProducerProfileScreen;