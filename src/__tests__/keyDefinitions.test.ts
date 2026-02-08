import { describe, it, expect } from 'vitest';
import { KEY_ROWS, DPAD_KEYS } from '@/constants/keyDefinitions';

describe('keyDefinitions', () => {
  describe('KEY_ROWS structure', () => {
    it('has 9 rows', () => {
      expect(KEY_ROWS).toHaveLength(9);
    });

    it('row 1 has 5 keys (graph keys)', () => {
      expect(KEY_ROWS[0]).toHaveLength(5);
    });

    it('row 2 has 6 keys (modifiers)', () => {
      expect(KEY_ROWS[1]).toHaveLength(6);
    });

    it('rows 3-9 each have 5 keys', () => {
      for (let i = 2; i < 9; i++) {
        expect(KEY_ROWS[i]).toHaveLength(5);
      }
    });

    it('totals 46 keys (5+6+5*7)', () => {
      const total = KEY_ROWS.reduce((sum, row) => sum + row.length, 0);
      expect(total).toBe(46);
    });
  });

  describe('every key has required fields', () => {
    const allKeys = KEY_ROWS.flat();

    it('every key has an id', () => {
      for (const key of allKeys) {
        expect(key.id).toBeTruthy();
      }
    });

    it('every key has a primary label', () => {
      for (const key of allKeys) {
        expect(key.primary).toBeTruthy();
      }
    });

    it('every key has a primaryAction', () => {
      for (const key of allKeys) {
        expect(key.primaryAction).toBeDefined();
        expect(key.primaryAction.type).toBeTruthy();
      }
    });

    it('every key has a color', () => {
      for (const key of allKeys) {
        expect(['dark', 'white', 'blue', 'yellow', 'green', 'black']).toContain(key.color);
      }
    });

    it('all key ids are unique', () => {
      const ids = allKeys.map(k => k.id);
      expect(new Set(ids).size).toBe(ids.length);
    });
  });

  describe('action types', () => {
    const allKeys = KEY_ROWS.flat();

    it('input actions have value', () => {
      for (const key of allKeys) {
        if (key.primaryAction.type === 'input') {
          expect((key.primaryAction as { value: string }).value).toBeDefined();
        }
      }
    });

    it('function actions have value', () => {
      for (const key of allKeys) {
        if (key.primaryAction.type === 'function') {
          expect((key.primaryAction as { value: string }).value).toBeDefined();
        }
      }
    });

    it('mode actions have mode', () => {
      for (const key of allKeys) {
        if (key.primaryAction.type === 'mode') {
          expect((key.primaryAction as { mode: string }).mode).toBeTruthy();
        }
      }
    });

    it('menu actions have menu', () => {
      for (const key of allKeys) {
        if (key.primaryAction.type === 'menu') {
          expect((key.primaryAction as { menu: string }).menu).toBeTruthy();
        }
      }
    });

    it('command actions have command', () => {
      for (const key of allKeys) {
        if (key.primaryAction.type === 'command') {
          expect((key.primaryAction as { command: string }).command).toBeTruthy();
        }
      }
    });
  });

  describe('specific keys', () => {
    const allKeys = KEY_ROWS.flat();
    const byId = (id: string) => allKeys.find(k => k.id === id)!;

    it('digit keys 0-9 input their digit', () => {
      for (let d = 0; d <= 9; d++) {
        const key = byId(String(d));
        expect(key.primaryAction).toEqual({ type: 'input', value: String(d) });
      }
    });

    it('operator keys input correct symbols', () => {
      expect(byId('add').primaryAction).toEqual({ type: 'input', value: '+' });
      expect(byId('subtract').primaryAction).toEqual({ type: 'input', value: '-' });
      expect(byId('multiply').primaryAction).toEqual({ type: 'input', value: '*' });
      expect(byId('divide').primaryAction).toEqual({ type: 'input', value: '/' });
    });

    it('trig functions insert with opening paren', () => {
      expect(byId('sin').primaryAction).toEqual({ type: 'function', value: 'sin(' });
      expect(byId('cos').primaryAction).toEqual({ type: 'function', value: 'cos(' });
      expect(byId('tan').primaryAction).toEqual({ type: 'function', value: 'tan(' });
    });

    it('2nd+trig gives inverse trig', () => {
      expect(byId('sin').secondAction).toEqual({ type: 'function', value: 'asin(' });
      expect(byId('cos').secondAction).toEqual({ type: 'function', value: 'acos(' });
      expect(byId('tan').secondAction).toEqual({ type: 'function', value: 'atan(' });
    });

    it('log/ln keys are function type', () => {
      expect(byId('log').primaryAction).toEqual({ type: 'function', value: 'log(' });
      expect(byId('ln').primaryAction).toEqual({ type: 'function', value: 'ln(' });
    });

    it('2nd modifier key is yellow', () => {
      expect(byId('2nd').color).toBe('yellow');
    });

    it('alpha modifier key is green', () => {
      expect(byId('alpha').color).toBe('green');
    });

    it('graph keys are blue', () => {
      for (const key of KEY_ROWS[0]) {
        expect(key.color).toBe('blue');
      }
    });

    it('number keys are white', () => {
      for (let d = 0; d <= 9; d++) {
        expect(byId(String(d)).color).toBe('white');
      }
    });

    it('enter key has SOLVE as alpha action', () => {
      expect(byId('enter').alphaAction).toEqual({ type: 'command', command: 'solve' });
    });

    it('2nd + GRAPH gives table mode', () => {
      expect(byId('graph').secondAction).toEqual({ type: 'mode', mode: 'table' });
    });

    it('alpha keys A-Z are mapped correctly', () => {
      const alphaMapping: Record<string, string> = {
        math: 'A', apps: 'B', prgm: 'C', recip: 'D', sin: 'E',
        cos: 'F', tan: 'G', power: 'H', square: 'I', comma: 'J',
        lparen: 'K', rparen: 'L', divide: 'M', log: 'N', '7': 'O',
        '8': 'P', '9': 'Q', multiply: 'R', ln: 'S', '4': 'T',
        '5': 'U', '6': 'V', subtract: 'W', sto: 'X', '1': 'Y',
        '2': 'Z',
      };
      for (const [keyId, letter] of Object.entries(alphaMapping)) {
        const key = byId(keyId);
        expect(key.alphaAction).toEqual({ type: 'input', value: letter });
      }
    });
  });

  describe('DPAD_KEYS', () => {
    it('has 4 directional keys', () => {
      expect(DPAD_KEYS).toHaveLength(4);
    });

    it('contains up, down, left, right', () => {
      const ids = DPAD_KEYS.map(k => k.id);
      expect(ids).toContain('up');
      expect(ids).toContain('down');
      expect(ids).toContain('left');
      expect(ids).toContain('right');
    });

    it('all dpad keys are command type', () => {
      for (const key of DPAD_KEYS) {
        expect(key.primaryAction.type).toBe('command');
      }
    });

    it('dpad ids match command names', () => {
      for (const key of DPAD_KEYS) {
        expect((key.primaryAction as { command: string }).command).toBe(key.id);
      }
    });
  });
});
