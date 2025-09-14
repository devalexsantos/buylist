import { View, Text, TouchableOpacity } from "react-native";

import { styles } from "./styles";
import { FilterStatus } from "@/types/FilterStatus";
import { StatusIcon } from "../StatusIcon";
import { Trash2 } from "lucide-react-native";

type ItemData = {
  status: FilterStatus;
  description: string;
}

type ItemProps = {
  data: ItemData;
  onPress: () => void;
  onRemove: () => void;
}

export function Item({ data, onPress, onRemove }: ItemProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.description}
        activeOpacity={0.8}
        onPress={() => onPress()}
      >
        <StatusIcon status={data.status} />
        <Text>{data.description}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => onRemove()}
      >
        <Trash2 size={18} color="#828282" />
      </TouchableOpacity>
    </View>
  )
}
