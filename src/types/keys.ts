export interface KeyDefinition {
  id: string;
  primary: string;
  secondLabel?: string;
  alphaLabel?: string;
  primaryAction: KeyAction;
  secondAction?: KeyAction;
  alphaAction?: KeyAction;
  color: 'dark' | 'white' | 'blue' | 'yellow' | 'green' | 'black';
  wide?: boolean;
}

export type KeyAction =
  | { type: 'input'; value: string }
  | { type: 'function'; value: string }
  | { type: 'mode'; mode: string }
  | { type: 'menu'; menu: string }
  | { type: 'command'; command: string }
  | { type: 'modifier'; modifier: string };
