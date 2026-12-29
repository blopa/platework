import type { ChoiceListProps } from '../components/ChoiceList';
import { ListGroup } from '../components/ListGroup';
import { ListRow } from '../components/ListRow';

export function FlatChoiceList({ choices, action }: ChoiceListProps) {
  return (
    <ListGroup>
      {choices.map(({ key, ...choice }) => (
        <ListRow key={key} variant="grouped" {...choice} />
      ))}
      {action ? <ListRow variant="grouped" {...action} /> : null}
    </ListGroup>
  );
}
