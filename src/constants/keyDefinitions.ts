import type { KeyDefinition } from '@/types/keys';

export const KEY_ROWS: KeyDefinition[][] = [
  // Row 1: Graph keys (blue)
  [
    { id: 'y=', primary: 'Y=', secondLabel: 'STAT PLOT', primaryAction: { type: 'mode', mode: 'yeditor' }, secondAction: { type: 'command', command: 'statplot' }, color: 'blue' },
    { id: 'window', primary: 'WINDOW', secondLabel: 'TBL SET', primaryAction: { type: 'mode', mode: 'window' }, secondAction: { type: 'command', command: 'tblset' }, color: 'blue' },
    { id: 'zoom', primary: 'ZOOM', secondLabel: 'FORMAT', primaryAction: { type: 'menu', menu: 'zoom' }, secondAction: { type: 'command', command: 'format' }, color: 'blue' },
    { id: 'trace', primary: 'TRACE', secondLabel: 'CALC', primaryAction: { type: 'command', command: 'trace' }, secondAction: { type: 'menu', menu: 'calc' }, color: 'blue' },
    { id: 'graph', primary: 'GRAPH', secondLabel: 'TABLE', primaryAction: { type: 'mode', mode: 'graph' }, secondAction: { type: 'mode', mode: 'table' }, color: 'blue' },
  ],
  // Row 2: 2nd, MODE, DEL
  [
    { id: '2nd', primary: '2nd', primaryAction: { type: 'modifier', modifier: '2nd' }, color: 'yellow' },
    { id: 'mode', primary: 'MODE', secondLabel: 'QUIT', primaryAction: { type: 'menu', menu: 'mode' }, secondAction: { type: 'mode', mode: 'home' }, color: 'dark' },
    { id: 'del', primary: 'DEL', secondLabel: 'INS', primaryAction: { type: 'command', command: 'delete' }, secondAction: { type: 'command', command: 'insert' }, color: 'dark' },
    { id: 'alpha', primary: 'ALPHA', primaryAction: { type: 'modifier', modifier: 'alpha' }, color: 'green' },
    { id: 'xtn', primary: 'X,T,θ,n', secondLabel: 'LINK', primaryAction: { type: 'input', value: 'x' }, secondAction: { type: 'command', command: 'link' }, color: 'dark' },
    { id: 'stat', primary: 'STAT', secondLabel: 'LIST', primaryAction: { type: 'menu', menu: 'stat' }, secondAction: { type: 'menu', menu: 'list' }, color: 'dark' },
  ],
  // Row 3: MATH, APPS, PRGM, VARS, CLEAR
  [
    { id: 'math', primary: 'MATH', secondLabel: 'TEST', alphaLabel: 'A', primaryAction: { type: 'menu', menu: 'math' }, secondAction: { type: 'menu', menu: 'test' }, alphaAction: { type: 'input', value: 'A' }, color: 'dark' },
    { id: 'apps', primary: 'APPS', secondLabel: 'ANGLE', alphaLabel: 'B', primaryAction: { type: 'menu', menu: 'apps' }, secondAction: { type: 'menu', menu: 'angle' }, alphaAction: { type: 'input', value: 'B' }, color: 'dark' },
    { id: 'prgm', primary: 'PRGM', secondLabel: 'DRAW', alphaLabel: 'C', primaryAction: { type: 'menu', menu: 'prgm' }, secondAction: { type: 'menu', menu: 'draw' }, alphaAction: { type: 'input', value: 'C' }, color: 'dark' },
    { id: 'vars', primary: 'VARS', secondLabel: 'DISTR', primaryAction: { type: 'menu', menu: 'vars' }, secondAction: { type: 'menu', menu: 'distr' }, color: 'dark' },
    { id: 'clear', primary: 'CLEAR', primaryAction: { type: 'command', command: 'clear' }, color: 'dark' },
  ],
  // Row 4: Inverse trig
  [
    { id: 'recip', primary: 'x⁻¹', secondLabel: 'MATRX', alphaLabel: 'D', primaryAction: { type: 'function', value: '^(-1)' }, secondAction: { type: 'menu', menu: 'matrix' }, alphaAction: { type: 'input', value: 'D' }, color: 'dark' },
    { id: 'sin', primary: 'sin', secondLabel: 'sin⁻¹', alphaLabel: 'E', primaryAction: { type: 'function', value: 'sin(' }, secondAction: { type: 'function', value: 'asin(' }, alphaAction: { type: 'input', value: 'E' }, color: 'dark' },
    { id: 'cos', primary: 'cos', secondLabel: 'cos⁻¹', alphaLabel: 'F', primaryAction: { type: 'function', value: 'cos(' }, secondAction: { type: 'function', value: 'acos(' }, alphaAction: { type: 'input', value: 'F' }, color: 'dark' },
    { id: 'tan', primary: 'tan', secondLabel: 'tan⁻¹', alphaLabel: 'G', primaryAction: { type: 'function', value: 'tan(' }, secondAction: { type: 'function', value: 'atan(' }, alphaAction: { type: 'input', value: 'G' }, color: 'dark' },
    { id: 'power', primary: '^', secondLabel: 'π', alphaLabel: 'H', primaryAction: { type: 'input', value: '^' }, secondAction: { type: 'input', value: 'π' }, alphaAction: { type: 'input', value: 'H' }, color: 'dark' },
  ],
  // Row 5: x², √, log, ln
  [
    { id: 'square', primary: 'x²', secondLabel: '√', alphaLabel: 'I', primaryAction: { type: 'function', value: '^2' }, secondAction: { type: 'function', value: '√(' }, alphaAction: { type: 'input', value: 'I' }, color: 'dark' },
    { id: 'comma', primary: ',', secondLabel: 'EE', alphaLabel: 'J', primaryAction: { type: 'input', value: ',' }, secondAction: { type: 'input', value: 'E' }, alphaAction: { type: 'input', value: 'J' }, color: 'dark' },
    { id: 'lparen', primary: '(', secondLabel: '{', alphaLabel: 'K', primaryAction: { type: 'input', value: '(' }, secondAction: { type: 'input', value: '{' }, alphaAction: { type: 'input', value: 'K' }, color: 'dark' },
    { id: 'rparen', primary: ')', secondLabel: '}', alphaLabel: 'L', primaryAction: { type: 'input', value: ')' }, secondAction: { type: 'input', value: '}' }, alphaAction: { type: 'input', value: 'L' }, color: 'dark' },
    { id: 'divide', primary: '÷', secondLabel: 'e', alphaLabel: 'M', primaryAction: { type: 'input', value: '/' }, secondAction: { type: 'input', value: 'e' }, alphaAction: { type: 'input', value: 'M' }, color: 'dark' },
  ],
  // Row 6: log, ln, sto
  [
    { id: 'log', primary: 'log', secondLabel: '10ˣ', alphaLabel: 'N', primaryAction: { type: 'function', value: 'log(' }, secondAction: { type: 'function', value: '10^(' }, alphaAction: { type: 'input', value: 'N' }, color: 'dark' },
    { id: '7', primary: '7', secondLabel: 'u', alphaLabel: 'O', primaryAction: { type: 'input', value: '7' }, secondAction: { type: 'input', value: 'u' }, alphaAction: { type: 'input', value: 'O' }, color: 'white' },
    { id: '8', primary: '8', secondLabel: 'v', alphaLabel: 'P', primaryAction: { type: 'input', value: '8' }, secondAction: { type: 'input', value: 'v' }, alphaAction: { type: 'input', value: 'P' }, color: 'white' },
    { id: '9', primary: '9', secondLabel: 'w', alphaLabel: 'Q', primaryAction: { type: 'input', value: '9' }, secondAction: { type: 'input', value: 'w' }, alphaAction: { type: 'input', value: 'Q' }, color: 'white' },
    { id: 'multiply', primary: '×', secondLabel: '[', alphaLabel: 'R', primaryAction: { type: 'input', value: '*' }, secondAction: { type: 'input', value: '[' }, alphaAction: { type: 'input', value: 'R' }, color: 'dark' },
  ],
  // Row 7
  [
    { id: 'ln', primary: 'ln', secondLabel: 'eˣ', alphaLabel: 'S', primaryAction: { type: 'function', value: 'ln(' }, secondAction: { type: 'function', value: 'exp(' }, alphaAction: { type: 'input', value: 'S' }, color: 'dark' },
    { id: '4', primary: '4', secondLabel: 'L4', alphaLabel: 'T', primaryAction: { type: 'input', value: '4' }, secondAction: { type: 'command', command: 'l4' }, alphaAction: { type: 'input', value: 'T' }, color: 'white' },
    { id: '5', primary: '5', secondLabel: 'L5', alphaLabel: 'U', primaryAction: { type: 'input', value: '5' }, secondAction: { type: 'command', command: 'l5' }, alphaAction: { type: 'input', value: 'U' }, color: 'white' },
    { id: '6', primary: '6', secondLabel: 'L6', alphaLabel: 'V', primaryAction: { type: 'input', value: '6' }, secondAction: { type: 'command', command: 'l6' }, alphaAction: { type: 'input', value: 'V' }, color: 'white' },
    { id: 'subtract', primary: '−', secondLabel: ']', alphaLabel: 'W', primaryAction: { type: 'input', value: '-' }, secondAction: { type: 'input', value: ']' }, alphaAction: { type: 'input', value: 'W' }, color: 'dark' },
  ],
  // Row 8
  [
    { id: 'sto', primary: 'STO→', secondLabel: 'RCL', alphaLabel: 'X', primaryAction: { type: 'input', value: '→' }, secondAction: { type: 'command', command: 'rcl' }, alphaAction: { type: 'input', value: 'X' }, color: 'dark' },
    { id: '1', primary: '1', secondLabel: 'L1', alphaLabel: 'Y', primaryAction: { type: 'input', value: '1' }, secondAction: { type: 'command', command: 'l1' }, alphaAction: { type: 'input', value: 'Y' }, color: 'white' },
    { id: '2', primary: '2', secondLabel: 'L2', alphaLabel: 'Z', primaryAction: { type: 'input', value: '2' }, secondAction: { type: 'command', command: 'l2' }, alphaAction: { type: 'input', value: 'Z' }, color: 'white' },
    { id: '3', primary: '3', secondLabel: 'L3', alphaLabel: ':', primaryAction: { type: 'input', value: '3' }, secondAction: { type: 'command', command: 'l3' }, alphaAction: { type: 'input', value: ':' }, color: 'white' },
    { id: 'add', primary: '+', secondLabel: 'MEM', alphaLabel: '"', primaryAction: { type: 'input', value: '+' }, secondAction: { type: 'command', command: 'mem' }, alphaAction: { type: 'input', value: '"' }, color: 'dark' },
  ],
  // Row 9
  [
    { id: 'on', primary: 'ON', secondLabel: 'OFF', primaryAction: { type: 'command', command: 'on' }, secondAction: { type: 'command', command: 'off' }, color: 'dark' },
    { id: '0', primary: '0', secondLabel: 'CATALOG', alphaLabel: ' ', primaryAction: { type: 'input', value: '0' }, secondAction: { type: 'menu', menu: 'catalog' }, alphaAction: { type: 'input', value: ' ' }, color: 'white' },
    { id: 'dot', primary: '.', secondLabel: 'i', alphaLabel: ':', primaryAction: { type: 'input', value: '.' }, secondAction: { type: 'input', value: 'i' }, alphaAction: { type: 'input', value: ':' }, color: 'white' },
    { id: 'negate', primary: '(−)', secondLabel: 'ANS', alphaLabel: '?', primaryAction: { type: 'input', value: '-' }, secondAction: { type: 'input', value: 'Ans' }, alphaAction: { type: 'input', value: '?' }, color: 'dark' },
    { id: 'enter', primary: 'ENTER', secondLabel: 'ENTRY', alphaLabel: 'SOLVE', primaryAction: { type: 'command', command: 'enter' }, secondAction: { type: 'command', command: 'entry' }, alphaAction: { type: 'command', command: 'solve' }, color: 'dark' },
  ],
];

export const DPAD_KEYS: KeyDefinition[] = [
  { id: 'up', primary: '▲', primaryAction: { type: 'command', command: 'up' }, color: 'dark' },
  { id: 'down', primary: '▼', primaryAction: { type: 'command', command: 'down' }, color: 'dark' },
  { id: 'left', primary: '◄', primaryAction: { type: 'command', command: 'left' }, color: 'dark' },
  { id: 'right', primary: '►', primaryAction: { type: 'command', command: 'right' }, color: 'dark' },
];
