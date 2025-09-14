import { Button } from '@/components/Button';
import { styles } from './style';
import { Alert, FlatList, View, Image, TouchableOpacity, Text } from 'react-native';
import { Input } from '@/components/Input';
import { useEffect, useState } from 'react';
import { Filter } from '@/components/Filter';
import { FilterStatus } from '@/types/FilterStatus';
import { Item } from '@/components/Item';
import { Items } from '@/types/Items';
import { get, remove, save, updateStatus } from '@/storage/itemsStorage';

const FILTER_STATUS: FilterStatus[] = [FilterStatus.PENDING, FilterStatus.DONE];

export function Home() {
  const [inputValue, setInputValue] = useState('');
  const [items, setItems] = useState<Items[]>([]);
  const [filterStatus, setFilterStatus] = useState<FilterStatus>(FilterStatus.PENDING);

  async function fetchItems() {
    try {
      const response = await get().then(data => data);
      setItems(response);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar os itens." + error);
    }
  }

  useEffect(() => {
    fetchItems();
  }, []);

  const handleAddItem = async (newItem: string) => {
    if (newItem.trim() === '') {
      return Alert.alert("Atenção", "Por favor, insira um item válido.");
    }
    const newItemObject: Items = {
      id: new Date().getTime().toString(),
      description: newItem,
      status: FilterStatus.PENDING
    };
    try {
      await save([...items, newItemObject]);
      fetchItems();
      setInputValue('');
    } catch (error) {
      Alert.alert("Erro", "Não foi possível adicionar o item." + error);
    }
  }

  const handleRemoveItem = async (id: string) => {
    try {
      await remove(id);
      fetchItems();
    } catch (error) {
      Alert.alert("Erro", "Não foi possível remover o item." + error);
    }
  }


  const handleToggleItemStatus = async (id: string) => {
    try {
      const itemToUpdate = items.find(item => item.id === id);
      if (!itemToUpdate) {
        return Alert.alert("Erro", "Item não encontrado.");
      }
      const newStatus = itemToUpdate.status === FilterStatus.PENDING ? FilterStatus.DONE : FilterStatus.PENDING;
      await updateStatus(id, newStatus);
      fetchItems();
    } catch (error) {
      Alert.alert("Erro", "Não foi possível atualizar o status do item." + error);
    }
  }

  const handleClearItems = async () => {
    Alert.alert("Atenção", "Tem certeza que deseja limpar todos os itens?", [
      {
        text: "Cancelar",
        style: "cancel"
      },
      {
        text: "Sim",
        onPress: async () => {
          try {
            await save([]);
            setItems([]);
          } catch (error) {
            Alert.alert("Erro", "Não foi possível limpar os itens." + error);
          }
        }
      }
    ]);
  }


  return (
    <View style={styles.container}>
      <Image source={require("@/assets/logo.png")} style={styles.logo} />

      <View style={styles.form}>
        <Input value={inputValue} onChangeText={(text) => setInputValue(text)} placeholder="O que você precisa comprar" />
        <Button title="Adicionar" onPress={
          () => handleAddItem(inputValue)
        } />
      </View>

      <View style={styles.content}>

        <View style={styles.header}>
          <View style={styles.filtersContainer}>
            {FILTER_STATUS.map((status) => (
              <Filter
                key={status}
                status={status}
                isActive={filterStatus === status}
                onPress={() => setFilterStatus(status)}
              />
            ))}
          </View>
          <TouchableOpacity onPress={handleClearItems}>
            <Text style={styles.clearText}>
              Limpar
            </Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={items.filter(item => item.status === filterStatus)}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Item
              data={{ description: item.description, status: item.status }}
              onPress={
                () => handleToggleItemStatus(item.id)
              }
              onRemove={
                () => handleRemoveItem(item.id)
              }
            />
          )}
          style={styles.list}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={() => (
            <Text style={styles.emptyText}>Nenhum item {
              filterStatus === FilterStatus.PENDING ? 'pendente' : 'comprado'
            }</Text>
          )}
          contentContainerStyle={{ paddingBottom: 34 }}
        />
      </View>
    </View>
  );
}

