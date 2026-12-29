import { ChevronRight } from 'lucide-react-native';
import type { ComponentType } from 'react';

import { useTheme } from '../hooks/useTheme';
import { ChevronIndicator } from './ChevronIndicator';
import { ListGroup } from './ListGroup';
import { ListRow } from './ListRow';

export type MenuListItem = {
  icon: ComponentType<{ size: number; color: string }>;
  title: string;
  description?: string;
  titleColor?: string;
  destructive?: boolean;
  showChevron?: boolean;
  selected?: boolean;
  testID?: string;
  onPress: () => void;
};

export type MenuListProps = { items: MenuListItem[] };

function orderMenuItems(items: MenuListItem[]): MenuListItem[] {
  return [
    ...items.filter((item) => !item.destructive),
    ...items.filter((item) => item.destructive),
  ];
}

export function MenuList({ items }: MenuListProps) {
  const theme = useTheme();

  const trailingFor = (item: MenuListItem) => {
    if (item.selected !== undefined) {
      return item.selected ? undefined : null;
    }

    return item.showChevron ? (
      <ChevronIndicator
        compact
        icon={ChevronRight}
        size={theme.iconSize.sm}
        color={theme.colors.text.tertiary}
      />
    ) : null;
  };

  return (
    <ListGroup flush>
      {orderMenuItems(items).map((item, index) => (
        <ListRow
          key={`${item.title}-${index}`}
          variant="grouped"
          icon={item.icon}
          iconColor={item.destructive ? theme.colors.status.error : undefined}
          title={item.title}
          titleColor={item.titleColor}
          subtitle={item.description}
          selected={item.selected}
          testID={item.testID}
          trailing={trailingFor(item)}
          onPress={item.onPress}
        />
      ))}
    </ListGroup>
  );
}
