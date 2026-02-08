import { test, expect, Page } from '@playwright/test';

// Ensure app is ready for keyboard input
async function ready(page: Page) {
  await page.goto('/');
  await page.waitForSelector('text=RAD');
  await page.locator('body').click();
}

// Type each character via keyboard.press
async function typeExpr(page: Page, expr: string) {
  for (const ch of expr) {
    await page.keyboard.press(ch);
  }
}

// The display content area (excludes keypad)
function displayContent(page: Page) {
  return page.locator('[class*="content"]').first();
}

test.describe('Calculator app loads', () => {
  test('shows the calculator with branding', async ({ page }) => {
    await ready(page);
    await expect(page.locator('text=Espoo Instruments')).toBeVisible();
    await expect(page.locator('text=EI-9000 PLUS CE CAS')).toBeVisible();
  });

  test('shows status bar with RAD indicator', async ({ page }) => {
    await ready(page);
    await expect(page.getByText('RAD', { exact: true })).toBeVisible();
    await expect(page.getByText('FUNC', { exact: true })).toBeVisible();
  });

  test('page title contains EI-9000', async ({ page }) => {
    await ready(page);
    await expect(page).toHaveTitle(/EI-9000/);
  });
});

test.describe('Basic arithmetic via keyboard', () => {
  test('evaluates 2+3=5', async ({ page }) => {
    await ready(page);
    await typeExpr(page, '2+3');
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('5');
  });

  test('evaluates 10*5=50', async ({ page }) => {
    await ready(page);
    await typeExpr(page, '10*5');
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('50');
  });

  test('evaluates 100/4=25', async ({ page }) => {
    await ready(page);
    await typeExpr(page, '100/4');
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('25');
  });

  test('evaluates 2^10=1024', async ({ page }) => {
    await ready(page);
    await typeExpr(page, '2^10');
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('1024');
  });

  test('evaluates (2+3)*4=20', async ({ page }) => {
    await ready(page);
    await typeExpr(page, '(2+3)*4');
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('20');
  });

  test('shows error for invalid expression', async ({ page }) => {
    await ready(page);
    await page.keyboard.press('+');
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('ERR');
  });
});

test.describe('Input editing', () => {
  test('backspace deletes last character', async ({ page }) => {
    await ready(page);
    await typeExpr(page, '123');
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('12');
  });

  test('escape clears input', async ({ page }) => {
    await ready(page);
    await typeExpr(page, '42');
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('42');
    // Escape clears empty input, then clears history
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
    await typeExpr(page, '7+1');
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('8');
  });

  test('arrow keys move cursor for mid-insertion', async ({ page }) => {
    await ready(page);
    await typeExpr(page, '13');
    await page.keyboard.press('ArrowLeft');
    await typeExpr(page, '2');
    // Buffer should be "123"
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('123');
  });
});

test.describe('History recall', () => {
  test('up arrow recalls previous expression', async ({ page }) => {
    await ready(page);
    await typeExpr(page, '7+7');
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('14');

    await typeExpr(page, '3+3');
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('6');

    // Up recalls "3+3", evaluate it again
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('Enter');
    // The display should now contain the input "3+3" twice and result "6" twice
    const text = await displayContent(page).innerText();
    const sixes = (text.match(/\b6\b/g) || []).length;
    expect(sixes).toBeGreaterThanOrEqual(2);
  });

  test('up then down restores original input', async ({ page }) => {
    await ready(page);
    await typeExpr(page, '5+5');
    await page.keyboard.press('Enter');
    // Type something, recall, then come back
    await typeExpr(page, '99');
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('ArrowDown');
    // Back to "99"
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('99');
  });
});

test.describe('Multiple calculations', () => {
  test('three calculations show in history', async ({ page }) => {
    await ready(page);
    await typeExpr(page, '1+1');
    await page.keyboard.press('Enter');
    await typeExpr(page, '2+2');
    await page.keyboard.press('Enter');
    await typeExpr(page, '3+3');
    await page.keyboard.press('Enter');
    const text = await displayContent(page).innerText();
    expect(text).toContain('2');
    expect(text).toContain('4');
    expect(text).toContain('6');
  });
});

test.describe('Y= editor', () => {
  test('can navigate to Y= editor', async ({ page }) => {
    await ready(page);
    await page.getByText('Y=', { exact: true }).click();
    await expect(displayContent(page)).toContainText('Y1=');
  });

  test('typing and Enter saves and advances slot', async ({ page }) => {
    await ready(page);
    await page.getByText('Y=', { exact: true }).click();
    await page.waitForTimeout(100);
    await typeExpr(page, 'x^2');
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('x^2');
  });

  test('up/down navigate Y= slots', async ({ page }) => {
    await ready(page);
    await page.getByText('Y=', { exact: true }).click();
    await page.waitForTimeout(100);
    await typeExpr(page, 'x^2');
    await page.keyboard.press('ArrowDown');
    await typeExpr(page, 'x+1');
    await page.keyboard.press('ArrowUp');
    await expect(displayContent(page)).toContainText('x^2');
  });
});

test.describe('Graph screen', () => {
  test('displays canvas', async ({ page }) => {
    await ready(page);
    await page.getByText('GRAPH', { exact: true }).click();
    await expect(page.locator('canvas')).toBeVisible();
  });

  test('shows graph after entering a function', async ({ page }) => {
    await ready(page);
    await page.getByText('Y=', { exact: true }).click();
    await page.waitForTimeout(100);
    await typeExpr(page, 'x^2');
    await page.keyboard.press('Enter');
    await page.getByText('GRAPH', { exact: true }).click();
    await expect(page.locator('canvas')).toBeVisible();
  });
});

test.describe('Window screen', () => {
  test('shows window settings', async ({ page }) => {
    await ready(page);
    await page.getByText('WINDOW', { exact: true }).click();
    await expect(displayContent(page)).toContainText(/min/i);
  });
});

test.describe('Table screen', () => {
  test('shows table with X column', async ({ page }) => {
    await ready(page);
    // Enter a function in Y= editor
    await page.getByText('Y=', { exact: true }).click();
    await page.waitForTimeout(100);
    await typeExpr(page, 'x');
    await page.keyboard.press('Enter');
    // Navigate to table via the 2nd+GRAPH (TABLE) button
    // The TABLE label is a 2nd function label above GRAPH
    // Click the key that has TABLE as its second label
    await page.locator('text=TABLE').first().click();
    await page.waitForTimeout(200);
    // Table screen should show numeric values
    const text = await displayContent(page).innerText();
    expect(text.length).toBeGreaterThan(0);
  });
});

test.describe('DPad', () => {
  test('arrow buttons are visible', async ({ page }) => {
    await ready(page);
    await expect(page.getByText('▲')).toBeVisible();
    await expect(page.getByText('▼')).toBeVisible();
    await expect(page.getByText('◄')).toBeVisible();
    await expect(page.getByText('►')).toBeVisible();
  });
});

test.describe('Status bar', () => {
  test('shows 2ND and ALPHA indicators', async ({ page }) => {
    await ready(page);
    // Scope to the display area to avoid matching key buttons
    const disp = page.locator('[class*="display"]').first();
    await expect(disp.getByText('2ND', { exact: true })).toBeVisible();
    await expect(disp.getByText('ALPHA', { exact: true })).toBeVisible();
  });
});

test.describe('Decimal and negative arithmetic', () => {
  test('evaluates 3.14*2', async ({ page }) => {
    await ready(page);
    await typeExpr(page, '3.14*2');
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('6.28');
  });

  test('evaluates 0-5=-5', async ({ page }) => {
    await ready(page);
    await typeExpr(page, '0-5');
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('-5');
  });
});

test.describe('Chained calculations', () => {
  test('multiple evaluations in sequence', async ({ page }) => {
    await ready(page);
    await typeExpr(page, '2^8');
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('256');

    await typeExpr(page, '100-1');
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('99');

    await typeExpr(page, '7*8');
    await page.keyboard.press('Enter');
    await expect(displayContent(page)).toContainText('56');
  });
});
