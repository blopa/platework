import { Children, createContext, Fragment, isValidElement, type ReactNode } from 'react';
import { type StyleProp, StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { overridable } from '../config/overridable';
import { useTheme } from '../hooks/useTheme';
import { PlatedList } from '../skin/PlatedList';
import { SectionLabel } from './SectionLabel';

export type ListGroupProps = {
  title?: string;
  footer?: string;
  children: ReactNode;
  testID?: string;
  flush?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

export const ListGroupContext = createContext<{ flush: boolean; index: number }>({
  flush: false,
  index: 0,
});

function PlatedListGroup({
  title,
  footer,
  children,
  testID,
  flush = false,
  className,
  style,
}: ListGroupProps) {
  const theme = useTheme();
  const rows = Children.toArray(children).filter((child) => isValidElement(child));

  return (
    <View testID={testID} className={className} style={style}>
      {title ? <SectionLabel className="mb-2 px-1">{title}</SectionLabel> : null}
      {!flush ? (
        <PlatedList>
          {rows.map((row, index) => (
            <ListGroupContext.Provider
              key={isValidElement(row) && row.key != null ? row.key : index}
              value={{ flush, index }}
            >
              {row}
            </ListGroupContext.Provider>
          ))}
        </PlatedList>
      ) : (
        <View>
          {rows.map((row, index) => (
            <Fragment key={isValidElement(row) && row.key != null ? row.key : index}>
              {index > 0 ? (
                <View
                  style={{
                    height: StyleSheet.hairlineWidth,
                    backgroundColor: theme.colors.background.ink10,
                    marginLeft: theme.spacing.padding.xl,
                  }}
                />
              ) : null}
              <ListGroupContext.Provider value={{ flush, index }}>{row}</ListGroupContext.Provider>
            </Fragment>
          ))}
        </View>
      )}
      {footer ? <Text className="mt-2 px-1 text-xs text-text-tertiary">{footer}</Text> : null}
    </View>
  );
}

export const ListGroup = overridable('ListGroup', PlatedListGroup);
