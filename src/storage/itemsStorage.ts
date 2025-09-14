import { FilterStatus } from "@/types/FilterStatus";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ITEMS_STORAGE_KEY = "@buylist:items";

export type ItemStorage = {
  id: string;
  status: FilterStatus;
  description: string;
}


export async function get(): Promise<ItemStorage[]> {

  try {
    const storage = await AsyncStorage.getItem(ITEMS_STORAGE_KEY);
    return storage ? JSON.parse(storage) : [];
  } catch (error) {
    throw new Error("Não foi possível carregar os itens." + error);
  }
}

export async function save(items: ItemStorage[]): Promise<void> {
  try {
    await AsyncStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    throw new Error("Não foi possível salvar os itens." + error);
  }
}

export async function remove(id: string): Promise<void> {
  try {
    const storedItems = await get();
    const filteredItems = storedItems.filter(item => item.id !== id);
    await save(filteredItems);
  } catch (error) {
    throw new Error("Não foi possível remover o item." + error);
  }
}

export async function updateStatus(id: string, status: FilterStatus): Promise<void> {
  try {
    const storedItems = await get();
    const updatedItems = storedItems.map(item =>
      item.id === id ? { ...item, status } : item
    );
    await save(updatedItems);
  } catch (error) {
    throw new Error("Não foi possível atualizar o status do item." + error);
  }
}
