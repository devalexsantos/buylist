import { FilterStatus } from "@/types/FilterStatus";
import { CircleCheck, CircleDashed } from "lucide-react-native";

const STATUS_ICONS = {
  [FilterStatus.DONE]: CircleCheck,
  [FilterStatus.PENDING]: CircleDashed,
};

export function StatusIcon({ status }: { status: FilterStatus }) {
  const IconComponent = STATUS_ICONS[status];
  return <IconComponent color="#000" size={16} />;
}
