import type { ChoiceRowProps } from '../components/ChoiceRow';
import { ListRow } from '../components/ListRow';

export function FlatChoiceRow({ title, disabled = false, onPress }: ChoiceRowProps) {
  return <ListRow title={title} disabled={disabled} onPress={onPress} />;
}
