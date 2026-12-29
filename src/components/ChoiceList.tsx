import type { ComponentType, ReactNode } from 'react';

import { overridable } from '../config/overridable';
import { PlatedChoiceRow } from '../skin/PlatedOptionRow';
import { ListRow } from './ListRow';

export type Choice = {
  key: string;
  title: string;
  subtitle?: string;
  leading?: ReactNode;
  selected: boolean;
  disabled?: boolean;
  onPress: () => void;
  testID?: string;
};

export type ChoiceListAction = {
  title: string;
  icon: ComponentType<{ size: number; color: string }>;
  disabled?: boolean;
  onPress: () => void;
  testID?: string;
};

export type ChoiceListProps = {
  choices: Choice[];
  action?: ChoiceListAction;
};

function PlatedChoiceList({ choices, action }: ChoiceListProps) {
  return (
    <>
      {choices.map(({ key, ...choice }, index) => (
        <PlatedChoiceRow key={key} index={index} {...choice} />
      ))}
      {action ? <ListRow variant="card" {...action} /> : null}
    </>
  );
}

export const ChoiceList = overridable('ChoiceList', PlatedChoiceList);
