import { test, expect, Page } from '@playwright/test';

// Ensure app is ready
async function ready(page: Page) {
  await page.goto('/');
  await page.waitForSelector('text=RAD');
  await page.locator('body').click();
}

// Click a calculator button by its data-key-id
function key(page: Page, id: string) {
  return page.locator(`[data-key-id="${id}"]`);
}

// The display content area
function displayContent(page: Page) {
  return page.locator('[class*="content"]').first();
}

// The input line within the home screen
function inputLine(page: Page) {
  return displayContent(page);
}

// Click a sequence of keys
async function clickKeys(page: Page, ...ids: string[]) {
  for (const id of ids) {
    await key(page, id).click();
  }
}

// ──────────────────────────────────────────────
// Number buttons
// ──────────────────────────────────────────────
test.describe('Number button clicks', () => {
  for (const digit of ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']) {
    test(`clicking ${digit} inserts ${digit}`, async ({ page }) => {
      await ready(page);
      await key(page, digit).click();
      await expect(inputLine(page)).toContainText(digit);
    });
  }

  test('clicking multiple digits builds a number', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '1', '2', '3', '4', '5');
    await expect(inputLine(page)).toContainText('12345');
  });
});

// ──────────────────────────────────────────────
// Arithmetic operator buttons
// ──────────────────────────────────────────────
test.describe('Operator button clicks', () => {
  test('add button inserts +', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '3', 'add', '4');
    await expect(inputLine(page)).toContainText('3+4');
  });

  test('subtract button inserts -', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '9', 'subtract', '2');
    await expect(inputLine(page)).toContainText('9-2');
  });

  test('multiply button inserts *', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '6', 'multiply', '7');
    await expect(inputLine(page)).toContainText('6*7');
  });

  test('divide button inserts /', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '8', 'divide', '2');
    await expect(inputLine(page)).toContainText('8/2');
  });

  test('power button inserts ^', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '2', 'power', '3');
    await expect(inputLine(page)).toContainText('2^3');
  });
});

// ──────────────────────────────────────────────
// Evaluate with ENTER button
// ──────────────────────────────────────────────
test.describe('ENTER button evaluates', () => {
  test('3+4=7 via button clicks', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '3', 'add', '4', 'enter');
    await expect(displayContent(page)).toContainText('7');
  });

  test('6*7=42 via button clicks', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '6', 'multiply', '7', 'enter');
    await expect(displayContent(page)).toContainText('42');
  });

  test('2^10=1024 via button clicks', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '2', 'power', '1', '0', 'enter');
    await expect(displayContent(page)).toContainText('1024');
  });

  test('8/2=4 via button clicks', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '8', 'divide', '2', 'enter');
    await expect(displayContent(page)).toContainText('4');
  });
});

// ──────────────────────────────────────────────
// Decimal and negate buttons
// ──────────────────────────────────────────────
test.describe('Decimal and negate buttons', () => {
  test('dot button inserts decimal point', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '3', 'dot', '1', '4');
    await expect(inputLine(page)).toContainText('3.14');
  });

  test('negate button inserts minus for negative number', async ({ page }) => {
    await ready(page);
    await clickKeys(page, 'negate', '5');
    await expect(inputLine(page)).toContainText('-5');
  });

  test('3.14*2=6.28 via buttons', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '3', 'dot', '1', '4', 'multiply', '2', 'enter');
    await expect(displayContent(page)).toContainText('6.28');
  });
});

// ──────────────────────────────────────────────
// Parentheses and comma
// ──────────────────────────────────────────────
test.describe('Parentheses and comma buttons', () => {
  test('left paren inserts (', async ({ page }) => {
    await ready(page);
    await clickKeys(page, 'lparen', '2', 'add', '3', 'rparen');
    await expect(inputLine(page)).toContainText('(2+3)');
  });

  test('(2+3)*4=20 via buttons', async ({ page }) => {
    await ready(page);
    await clickKeys(page, 'lparen', '2', 'add', '3', 'rparen', 'multiply', '4', 'enter');
    await expect(displayContent(page)).toContainText('20');
  });

  test('comma button inserts comma', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '1', 'comma', '2');
    await expect(inputLine(page)).toContainText('1,2');
  });
});

// ──────────────────────────────────────────────
// Function buttons (sin, cos, tan, log, ln)
// ──────────────────────────────────────────────
test.describe('Function buttons', () => {
  test('sin button inserts sin(', async ({ page }) => {
    await ready(page);
    await key(page, 'sin').click();
    await expect(inputLine(page)).toContainText('sin(');
  });

  test('cos button inserts cos(', async ({ page }) => {
    await ready(page);
    await key(page, 'cos').click();
    await expect(inputLine(page)).toContainText('cos(');
  });

  test('tan button inserts tan(', async ({ page }) => {
    await ready(page);
    await key(page, 'tan').click();
    await expect(inputLine(page)).toContainText('tan(');
  });

  test('log button inserts log(', async ({ page }) => {
    await ready(page);
    await key(page, 'log').click();
    await expect(inputLine(page)).toContainText('log(');
  });

  test('ln button inserts ln(', async ({ page }) => {
    await ready(page);
    await key(page, 'ln').click();
    await expect(inputLine(page)).toContainText('ln(');
  });

  test('sin(0)=0 via buttons', async ({ page }) => {
    await ready(page);
    await clickKeys(page, 'sin', '0', 'rparen', 'enter');
    await expect(displayContent(page)).toContainText('0');
  });
});

// ──────────────────────────────────────────────
// Special function buttons (x², x⁻¹)
// ──────────────────────────────────────────────
test.describe('Special function buttons', () => {
  test('square button inserts ^2', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '5', 'square');
    await expect(inputLine(page)).toContainText('5^2');
  });

  test('5^2=25 via square button', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '5', 'square', 'enter');
    await expect(displayContent(page)).toContainText('25');
  });

  test('reciprocal button inserts ^(-1)', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '4', 'recip');
    await expect(inputLine(page)).toContainText('4^(-1)');
  });

  test('4^(-1)=0.25 via reciprocal button', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '4', 'recip', 'enter');
    await expect(displayContent(page)).toContainText('0.25');
  });
});

// ──────────────────────────────────────────────
// X,T,θ,n button
// ──────────────────────────────────────────────
test.describe('X,T,θ,n button', () => {
  test('inserts x into input', async ({ page }) => {
    await ready(page);
    await key(page, 'xtn').click();
    await expect(inputLine(page)).toContainText('x');
  });
});

// ──────────────────────────────────────────────
// STO→ button
// ──────────────────────────────────────────────
test.describe('STO→ button', () => {
  test('inserts → into input', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '5', 'sto');
    await expect(inputLine(page)).toContainText('→');
  });
});

// ──────────────────────────────────────────────
// DEL button
// ──────────────────────────────────────────────
test.describe('DEL button', () => {
  test('deletes last character', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '1', '2', '3');
    await expect(inputLine(page)).toContainText('123');
    await key(page, 'del').click();
    await expect(inputLine(page)).toContainText('12');
  });

  test('deleting all characters empties input', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '5');
    await key(page, 'del').click();
    // After deleting, 5 should be gone from input
    await clickKeys(page, '7', 'enter');
    await expect(displayContent(page)).toContainText('7');
  });
});

// ──────────────────────────────────────────────
// CLEAR button
// ──────────────────────────────────────────────
test.describe('CLEAR button', () => {
  test('clears the input buffer', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '9', '9', '9');
    await expect(inputLine(page)).toContainText('999');
    await key(page, 'clear').click();
    // After clearing, type a new expression
    await clickKeys(page, '1', 'enter');
    await expect(displayContent(page)).toContainText('1');
  });
});

// ──────────────────────────────────────────────
// ON button
// ──────────────────────────────────────────────
test.describe('ON button', () => {
  test('returns to home mode from Y= editor', async ({ page }) => {
    await ready(page);
    await key(page, 'y=').click();
    await expect(displayContent(page)).toContainText('Y1=');
    await key(page, 'on').click();
    // Should be back on home screen - no Y1= visible
    await clickKeys(page, '1', 'add', '1', 'enter');
    await expect(displayContent(page)).toContainText('2');
  });

  test('returns to home mode from graph', async ({ page }) => {
    await ready(page);
    await key(page, 'graph').click();
    await expect(page.locator('canvas')).toBeVisible();
    await key(page, 'on').click();
    await clickKeys(page, '3', 'add', '3', 'enter');
    await expect(displayContent(page)).toContainText('6');
  });
});

// ──────────────────────────────────────────────
// 2nd modifier button
// ──────────────────────────────────────────────
test.describe('2nd modifier button', () => {
  test('2nd + sin inserts asin(', async ({ page }) => {
    await ready(page);
    await key(page, '2nd').click();
    await key(page, 'sin').click();
    await expect(inputLine(page)).toContainText('asin(');
  });

  test('2nd + cos inserts acos(', async ({ page }) => {
    await ready(page);
    await key(page, '2nd').click();
    await key(page, 'cos').click();
    await expect(inputLine(page)).toContainText('acos(');
  });

  test('2nd + tan inserts atan(', async ({ page }) => {
    await ready(page);
    await key(page, '2nd').click();
    await key(page, 'tan').click();
    await expect(inputLine(page)).toContainText('atan(');
  });

  test('2nd + power inserts π', async ({ page }) => {
    await ready(page);
    await key(page, '2nd').click();
    await key(page, 'power').click();
    await expect(inputLine(page)).toContainText('π');
  });

  test('2nd + square inserts √(', async ({ page }) => {
    await ready(page);
    await key(page, '2nd').click();
    await key(page, 'square').click();
    await expect(inputLine(page)).toContainText('√(');
  });

  test('2nd + ln inserts exp(', async ({ page }) => {
    await ready(page);
    await key(page, '2nd').click();
    await key(page, 'ln').click();
    await expect(inputLine(page)).toContainText('exp(');
  });

  test('2nd + log inserts 10^(', async ({ page }) => {
    await ready(page);
    await key(page, '2nd').click();
    await key(page, 'log').click();
    await expect(inputLine(page)).toContainText('10^(');
  });

  test('2nd + dot inserts i', async ({ page }) => {
    await ready(page);
    await key(page, '2nd').click();
    await key(page, 'dot').click();
    await expect(inputLine(page)).toContainText('i');
  });

  test('2nd + negate inserts Ans', async ({ page }) => {
    await ready(page);
    await key(page, '2nd').click();
    await key(page, 'negate').click();
    await expect(inputLine(page)).toContainText('Ans');
  });

  test('2nd + divide inserts e', async ({ page }) => {
    await ready(page);
    await key(page, '2nd').click();
    await key(page, 'divide').click();
    await expect(inputLine(page)).toContainText('e');
  });

  test('2nd + lparen inserts {', async ({ page }) => {
    await ready(page);
    await key(page, '2nd').click();
    await key(page, 'lparen').click();
    await expect(inputLine(page)).toContainText('{');
  });

  test('2nd + rparen inserts }', async ({ page }) => {
    await ready(page);
    await key(page, '2nd').click();
    await key(page, 'rparen').click();
    await expect(inputLine(page)).toContainText('}');
  });

  test('2nd + multiply inserts [', async ({ page }) => {
    await ready(page);
    await key(page, '2nd').click();
    await key(page, 'multiply').click();
    await expect(inputLine(page)).toContainText('[');
  });

  test('2nd + subtract inserts ]', async ({ page }) => {
    await ready(page);
    await key(page, '2nd').click();
    await key(page, 'subtract').click();
    await expect(inputLine(page)).toContainText(']');
  });

  test('2nd + GRAPH switches to TABLE mode', async ({ page }) => {
    await ready(page);
    // First enter a function so table has data
    await key(page, 'y=').click();
    await page.waitForTimeout(100);
    await page.keyboard.press('x');
    await page.keyboard.press('Enter');
    await key(page, 'on').click();
    // Now 2nd + GRAPH = TABLE
    await key(page, '2nd').click();
    await key(page, 'graph').click();
    await page.waitForTimeout(200);
    const text = await displayContent(page).innerText();
    expect(text.length).toBeGreaterThan(0);
  });

  test('2nd + MODE returns to home (QUIT)', async ({ page }) => {
    await ready(page);
    await key(page, 'y=').click();
    await expect(displayContent(page)).toContainText('Y1=');
    await key(page, '2nd').click();
    await key(page, 'mode').click();
    // Should be back at home - use keyboard to type since modifier may linger
    await page.keyboard.press('1');
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('1');
  });
});

// ──────────────────────────────────────────────
// ALPHA modifier button
// ──────────────────────────────────────────────
test.describe('ALPHA modifier button', () => {
  test('ALPHA + MATH inserts A', async ({ page }) => {
    await ready(page);
    await key(page, 'alpha').click();
    await key(page, 'math').click();
    await expect(inputLine(page)).toContainText('A');
  });

  test('ALPHA + APPS inserts B', async ({ page }) => {
    await ready(page);
    await key(page, 'alpha').click();
    await key(page, 'apps').click();
    await expect(inputLine(page)).toContainText('B');
  });

  test('ALPHA + PRGM inserts C', async ({ page }) => {
    await ready(page);
    await key(page, 'alpha').click();
    await key(page, 'prgm').click();
    await expect(inputLine(page)).toContainText('C');
  });

  test('ALPHA + sin inserts E', async ({ page }) => {
    await ready(page);
    await key(page, 'alpha').click();
    await key(page, 'sin').click();
    await expect(inputLine(page)).toContainText('E');
  });

  test('ALPHA + cos inserts F', async ({ page }) => {
    await ready(page);
    await key(page, 'alpha').click();
    await key(page, 'cos').click();
    await expect(inputLine(page)).toContainText('F');
  });

  test('ALPHA + 1 inserts Y', async ({ page }) => {
    await ready(page);
    await key(page, 'alpha').click();
    await key(page, '1').click();
    await expect(inputLine(page)).toContainText('Y');
  });

  test('ALPHA + 2 inserts Z', async ({ page }) => {
    await ready(page);
    await key(page, 'alpha').click();
    await key(page, '2').click();
    await expect(inputLine(page)).toContainText('Z');
  });

  test('ALPHA + sto inserts X', async ({ page }) => {
    await ready(page);
    await key(page, 'alpha').click();
    await key(page, 'sto').click();
    await expect(inputLine(page)).toContainText('X');
  });
});

// ──────────────────────────────────────────────
// Mode buttons (Y=, WINDOW, GRAPH)
// ──────────────────────────────────────────────
test.describe('Mode buttons', () => {
  test('Y= button enters Y editor', async ({ page }) => {
    await ready(page);
    await key(page, 'y=').click();
    await expect(displayContent(page)).toContainText('Y1=');
  });

  test('WINDOW button enters window settings', async ({ page }) => {
    await ready(page);
    await key(page, 'window').click();
    await expect(displayContent(page)).toContainText(/min/i);
  });

  test('GRAPH button enters graph mode', async ({ page }) => {
    await ready(page);
    await key(page, 'graph').click();
    await expect(page.locator('canvas')).toBeVisible();
  });
});

// ──────────────────────────────────────────────
// DPad buttons
// ──────────────────────────────────────────────
test.describe('DPad buttons', () => {
  test('all four DPad buttons are visible', async ({ page }) => {
    await ready(page);
    await expect(key(page, 'up')).toBeVisible();
    await expect(key(page, 'down')).toBeVisible();
    await expect(key(page, 'left')).toBeVisible();
    await expect(key(page, 'right')).toBeVisible();
  });

  test('left arrow moves cursor for insertion', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '1', '3');
    await key(page, 'left').click();
    await clickKeys(page, '2');
    await key(page, 'enter').click();
    // Should evaluate 123
    await expect(displayContent(page)).toContainText('123');
  });

  test('up arrow recalls history', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '7', 'add', '7', 'enter');
    await expect(displayContent(page)).toContainText('14');
    // Press up to recall
    await key(page, 'up').click();
    await key(page, 'enter').click();
    // Should see 14 again
    const text = await displayContent(page).innerText();
    const count = (text.match(/14/g) || []).length;
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('up then down restores input', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '5', 'add', '5', 'enter');
    await clickKeys(page, '9', '9');
    await key(page, 'up').click();
    await key(page, 'down').click();
    await key(page, 'enter').click();
    await expect(displayContent(page)).toContainText('99');
  });

  test('DPad navigates Y= editor slots', async ({ page }) => {
    await ready(page);
    await key(page, 'y=').click();
    await page.waitForTimeout(100);
    await page.keyboard.type('x');
    await key(page, 'down').click();
    await page.keyboard.type('2x');
    await key(page, 'up').click();
    await expect(displayContent(page)).toContainText('x');
  });
});

// ──────────────────────────────────────────────
// ZOOM button
// ──────────────────────────────────────────────
test.describe('ZOOM button', () => {
  test('opens zoom menu', async ({ page }) => {
    await ready(page);
    await key(page, 'zoom').click();
    // Zoom menu overlay should be visible
    await expect(page.locator('[class*="overlay"]').first()).toBeVisible();
  });
});

// ──────────────────────────────────────────────
// TRACE button
// ──────────────────────────────────────────────
test.describe('TRACE button', () => {
  test('activates trace in graph mode', async ({ page }) => {
    await ready(page);
    // Enter a function first
    await key(page, 'y=').click();
    await page.waitForTimeout(100);
    await page.keyboard.type('x');
    await page.keyboard.press('Enter');
    await key(page, 'graph').click();
    await page.waitForTimeout(200);
    // Activate trace
    await key(page, 'trace').click();
    // Should show trace coordinates or an indicator
    await expect(page.locator('canvas')).toBeVisible();
  });
});

// ──────────────────────────────────────────────
// MODE button
// ──────────────────────────────────────────────
test.describe('MODE button', () => {
  test('opens mode menu', async ({ page }) => {
    await ready(page);
    await key(page, 'mode').click();
    // Mode menu overlay should be visible
    await expect(page.locator('[class*="overlay"]').first()).toBeVisible();
  });
});

// ──────────────────────────────────────────────
// MATH, STAT, VARS, APPS, PRGM menu buttons
// ──────────────────────────────────────────────
test.describe('Menu buttons', () => {
  test('MATH button opens math menu', async ({ page }) => {
    await ready(page);
    await key(page, 'math').click();
    await expect(page.locator('[class*="overlay"]').first()).toBeVisible();
  });

  test('STAT button opens stat menu', async ({ page }) => {
    await ready(page);
    await key(page, 'stat').click();
    await expect(page.locator('[class*="overlay"]').first()).toBeVisible();
  });

  test('VARS button opens vars menu', async ({ page }) => {
    await ready(page);
    await key(page, 'vars').click();
    await expect(page.locator('[class*="overlay"]').first()).toBeVisible();
  });

  test('APPS button opens apps menu', async ({ page }) => {
    await ready(page);
    await key(page, 'apps').click();
    await expect(page.locator('[class*="overlay"]').first()).toBeVisible();
  });

  test('PRGM button opens programs menu', async ({ page }) => {
    await ready(page);
    await key(page, 'prgm').click();
    await expect(page.locator('[class*="overlay"]').first()).toBeVisible();
  });
});

// ──────────────────────────────────────────────
// Button-only full expression workflows
// ──────────────────────────────────────────────
test.describe('Full expression workflows via buttons only', () => {
  test('sin(0)=0 entirely with buttons', async ({ page }) => {
    await ready(page);
    await clickKeys(page, 'sin', '0', 'rparen', 'enter');
    await expect(displayContent(page)).toContainText('0');
  });

  test('log button inserts log( and evaluates', async ({ page }) => {
    await ready(page);
    // mathjs log is natural log: log(e) = 1
    await clickKeys(page, 'log');
    await expect(inputLine(page)).toContainText('log(');
    // log(10) should give approximately 2.302
    await clickKeys(page, '1', '0', 'rparen', 'enter');
    await expect(displayContent(page)).toContainText('2.302');
  });

  test('ln button inserts ln(', async ({ page }) => {
    await ready(page);
    await clickKeys(page, 'ln');
    await expect(inputLine(page)).toContainText('ln(');
  });

  test('√(9)=3 via 2nd+square', async ({ page }) => {
    await ready(page);
    await key(page, '2nd').click();
    await clickKeys(page, 'square', '9', 'rparen', 'enter');
    await expect(displayContent(page)).toContainText('3');
  });

  test('10^(2)=100 via 2nd+log', async ({ page }) => {
    await ready(page);
    await key(page, '2nd').click();
    await clickKeys(page, 'log', '2', 'rparen', 'enter');
    await expect(displayContent(page)).toContainText('100');
  });

  test('chain: type, clear, type new, evaluate', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '9', '9', '9');
    await key(page, 'clear').click();
    await clickKeys(page, '4', '2', 'enter');
    await expect(displayContent(page)).toContainText('42');
  });

  test('chain: type, delete, continue, evaluate', async ({ page }) => {
    await ready(page);
    await clickKeys(page, '1', '0', '0', '0');
    await key(page, 'del').click();
    // Should now be 100
    await key(page, 'enter').click();
    await expect(displayContent(page)).toContainText('100');
  });

  test('complex expression with parentheses via buttons', async ({ page }) => {
    await ready(page);
    // (5+3)*2 = 16
    await clickKeys(page, 'lparen', '5', 'add', '3', 'rparen', 'multiply', '2', 'enter');
    await expect(displayContent(page)).toContainText('16');
  });

  test('squared then add via buttons', async ({ page }) => {
    await ready(page);
    // 3^2+4^2 = 9+16 = 25
    await clickKeys(page, '3', 'square', 'add', '4', 'square', 'enter');
    await expect(displayContent(page)).toContainText('25');
  });
});

// ──────────────────────────────────────────────
// Every button is visible on the page
// ──────────────────────────────────────────────
test.describe('All buttons are rendered', () => {
  const allKeyIds = [
    // Row 1
    'y=', 'window', 'zoom', 'trace', 'graph',
    // Row 2
    '2nd', 'mode', 'del', 'alpha', 'xtn', 'stat',
    // Row 3
    'math', 'apps', 'prgm', 'vars', 'clear',
    // Row 4
    'recip', 'sin', 'cos', 'tan', 'power',
    // Row 5
    'square', 'comma', 'lparen', 'rparen', 'divide',
    // Row 6
    'log', '7', '8', '9', 'multiply',
    // Row 7
    'ln', '4', '5', '6', 'subtract',
    // Row 8
    'sto', '1', '2', '3', 'add',
    // Row 9
    'on', '0', 'dot', 'negate', 'enter',
    // DPad
    'up', 'down', 'left', 'right',
  ];

  test('all 49 buttons are visible', async ({ page }) => {
    await ready(page);
    for (const id of allKeyIds) {
      await expect(key(page, id)).toBeVisible();
    }
  });
});
