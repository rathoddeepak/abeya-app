import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { Searchbar, Text, FAB, SegmentedButtons, Portal, Modal, RadioButton, Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { DashboardScreenNavigationProp } from '../navigation/types';
import { Colors } from '../constants/colors';
import { Producer, CertificationType } from '../types';
import { ProducerService } from '../services/producer';
import { AuthService } from '../services/auth';
import ProducerCard from '../components/ProducerCard';

const DashboardScreen: React.FC = () => {
  const navigation = useNavigation<DashboardScreenNavigationProp>();
  const [producers, setProducers] = useState<Producer[]>([]);
  const [filteredProducers, setFilteredProducers] = useState<Producer[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'id'>('name');
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [selectedCertification, setSelectedCertification] = useState<CertificationType | 'all'>('all');
  const [refreshing, setRefreshing] = useState(false);

  const agent = AuthService.getCurrentUser();

  useEffect(() => {
    loadProducers();
  }, []);

  useEffect(() => {
    applyFiltersAndSort();
  }, [producers, searchQuery, sortBy, selectedCertification]);

  const loadProducers = () => {
    const allProducers = ProducerService.getAllProducers();
    
    // Generate mock data if no producers exist
    if (allProducers.length === 0) {
      ProducerService.generateMockProducers();
      const mockProducers = ProducerService.getAllProducers();
      setProducers(mockProducers);
    } else {
      setProducers(allProducers);
    }
  };

  const applyFiltersAndSort = () => {
    let filtered = [...producers];

    // Apply search filter
    if (searchQuery) {
      filtered = ProducerService.searchProducers(searchQuery);
    }

    // Apply certification filter
    if (selectedCertification !== 'all') {
      filtered = filtered.filter(p =>
        p.certifications.some(c => c.type === selectedCertification && c.isActive)
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else {
        return a.id.localeCompare(b.id);
      }
    });

    setFilteredProducers(filtered);
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadProducers();
    setRefreshing(false);
  };

  const renderProducer = ({ item }: { item: Producer }) => (
    <ProducerCard
      producer={item}
      onPress={() => navigation.navigate('ProducerProfile', { producerId: item.id })}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Bienvenue {agent?.name} 👋</Text>
        <Searchbar
          placeholder="Rechercher par nom ou ID"
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
        
        <View style={styles.controls}>
          <SegmentedButtons
            value={sortBy}
            onValueChange={value => setSortBy(value as 'name' | 'id')}
            buttons={[
              { value: 'name', label: 'Nom' },
              { value: 'id', label: 'ID' },
            ]}
            style={styles.segmentedButtons}
          />
          
          <Button
            mode="outlined"
            onPress={() => setFilterModalVisible(true)}
            style={styles.filterButton}
          >
            Filtrer
          </Button>
        </View>
        
        <Text style={styles.count}>
          {filteredProducers.length} producteur{filteredProducers.length > 1 ? 's' : ''}
        </Text>
      </View>

      <FlatList
        data={filteredProducers}
        renderItem={renderProducer}
        keyExtractor={item => item.id}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Aucun producteur trouvé</Text>
          </View>
        }
      />

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('AddProducer')}
      />

      <Portal>
        <Modal
          visible={filterModalVisible}
          onDismiss={() => setFilterModalVisible(false)}
          contentContainerStyle={styles.modalContent}
        >
          <Text style={styles.modalTitle}>Filtrer par certification</Text>
          <RadioButton.Group
            onValueChange={value => setSelectedCertification(value as CertificationType | 'all')}
            value={selectedCertification}
          >
            <RadioButton.Item label="Tous" value="all" />
            <RadioButton.Item label={CertificationType.FAIRTRADE} value={CertificationType.FAIRTRADE} />
            <RadioButton.Item label={CertificationType.ORGANIC} value={CertificationType.ORGANIC} />
            <RadioButton.Item label={CertificationType.RAINFOREST} value={CertificationType.RAINFOREST} />
            <RadioButton.Item label={CertificationType.ORDINAIRE} value={CertificationType.ORDINAIRE} />
          </RadioButton.Group>
          <Button
            mode="contained"
            onPress={() => setFilterModalVisible(false)}
            style={styles.modalButton}
          >
            Appliquer
          </Button>
        </Modal>
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.surface,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  greeting: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 12,
  },
  searchbar: {
    marginBottom: 12,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  segmentedButtons: {
    flex: 1,
    marginRight: 8,
  },
  filterButton: {
    marginLeft: 8,
  },
  count: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  list: {
    paddingVertical: 8,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.primary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  modalContent: {
    backgroundColor: Colors.surface,
    padding: 20,
    margin: 20,
    borderRadius: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  modalButton: {
    marginTop: 16,
  },
});

export default DashboardScreen;