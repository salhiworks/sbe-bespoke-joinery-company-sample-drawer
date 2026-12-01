import { expect, test, type Page } from '@playwright/test';
import { atStep, collectErrors, isDemo, tableToCheck } from './site';

async function openForm(page: Page, query = '') {
  await page.goto('/quote/' + query, { waitUntil: 'networkidle' });
  await atStep(page, /The piece/);
}

test('alcove units from the first step to a receipt: six steps, a review, and a receipt that says it is a demo', async ({ page }) => {
  const errors = collectErrors(page);
  await openForm(page);
  await expect(page.getByRole('listitem').filter({ hasText: 'The piece' }).first()).toHaveAttribute('aria-current', 'step');
  await page.getByRole('radio', { name: /Alcove cupboards and shelves/ }).check();
  await page.getByRole('radio', { name: 'A pair, either side of a chimney breast' }).check();
  await page.getByRole('checkbox', { name: 'Cupboards below' }).check();
  await page.getByRole('checkbox', { name: 'Room for a television, speakers or records' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /The room/ })).toBeFocused();
  await expect(page.getByText('An area and a postcode district only')).toBeVisible();
  await page.getByLabel('Area or town').fill('Pontcanna');
  await page.getByLabel(/Postcode district/).fill('CF11');
  await page.getByRole('radio', { name: 'Being decorated or replastered' }).check();
  await page.getByLabel(/Rough sizes/).fill('Alcoves about 95 and 102 cm wide');
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /Timber & finish/ })).toBeFocused();
  await page.getByRole('checkbox', { name: 'Oak', exact: true }).check();
  await page.getByRole('checkbox', { name: /Painted — a colour in mind/ }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /Timing & budget/ })).toBeFocused();
  await page.getByRole('radio', { name: 'We know roughly what we want' }).check();
  await page.getByRole('radio', { name: 'In the next three to six months' }).check();
  await page.getByRole('radio', { name: '£3,000 to £7,500' }).check();
  await page.getByLabel(/Anything else/).fill('A Victorian terrace; records on the left.');
  await page.getByRole('button', { name: 'Continue' }).click();

  await atStep(page, /Your details/);
  await page.getByLabel('Your name').fill('Rowan Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('rowan@tridarn-visitor.example');
  await page.getByRole('radio', { name: 'Email', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await atStep(page, /Check & send/);
  const review = page.locator('.review');
  for (const words of ['Alcove cupboards and shelves', 'A pair, either side of a chimney breast', 'Pontcanna, CF11', 'Being decorated or replastered', 'Alcoves about 95 and 102 cm wide', 'Oak', 'In the next three to six months', '£3,000 to £7,500']) await expect(review).toContainText(words);
  await expect(page.getByText('This asks for a visit and a quotation — it is not an order.')).toBeVisible();
  await page.getByRole('button', { name: 'Send request' }).click();

  const receipt = page.locator('.receipt');
  await expect(receipt).toBeFocused();
  if (isDemo()) {
    await expect(receipt).toContainText('Demo brief recorded');
    await expect(receipt).toContainText('Demo request — it was not sent to anyone.');
  }
  await expect(receipt.locator('.receipt-reference')).not.toBeEmpty();
  await expect(receipt).toContainText('Nothing is made unless you agree the drawings and accept the quotation.');
  await page.getByRole('button', { name: 'Start another brief' }).click();
  await atStep(page, /The piece/);
  expect(errors).toEqual([]);
});

test('a step cannot be skipped: the problems are listed, linked and the first one focused', async ({ page }) => {
  await openForm(page);
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Choose a service.');
  await expect(page.getByRole('radio', { name: /Kitchens/ })).toBeFocused();
  await page.getByRole('radio', { name: /Larders, utility and boot rooms/ }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('What should the room do?: This is required.');
  await expect(page.getByRole('group', { name: 'What should the room do?' })).toHaveAttribute('aria-describedby', /error/);
});

test('the brief asks what a joiner needs — never a street address, codes, an empty home or bank details', async ({ page }) => {
  await openForm(page, '?service=wardrobes-and-dressing-rooms');
  await page.getByRole('radio', { name: 'Under a sloping ceiling' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await atStep(page, /The room/);
  await expect(page.locator('input[autocomplete="street-address"]')).toHaveCount(0);
  await expect(page.getByLabel(/^Address/)).toHaveCount(0);
  // Sizes are optional and never required: the joiner measures on the visit.
  await expect(page.getByLabel(/Rough sizes/)).toBeVisible();
  await expect(page.getByText('No need to measure: we measure everything on the visit.')).toBeVisible();
  const words = (await page.locator('form').innerText()).toLowerCase();
  for (const never of ['alarm code', 'key safe', 'sort code', 'account number', 'passport', 'driving licence', 'when will the home be empty']) expect(words, never).not.toContain(never);
});

test('a budget band, never a price: the form says so', async ({ page }) => {
  await tableToCheck(page);
  await page.getByRole('button', { name: /Change\s*timing and budget/ }).click();
  await atStep(page, /Timing & budget/);
  await expect(page.getByText('A range helps us suggest the right timber and making. It is not a price')).toBeVisible();
  await expect(page.getByRole('group', { name: /budget/ }).getByRole('radio')).toHaveCount(7);
});

test('a full postcode gets a gentle offer to keep only the district', async ({ page }) => {
  await openForm(page, '?service=freestanding-furniture');
  await page.getByRole('radio', { name: 'A desk', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  const postcode = page.getByLabel(/Postcode district/);
  await postcode.fill('cf14 2ab');
  await page.getByRole('button', { name: 'Keep only CF14' }).click();
  await expect(postcode).toHaveValue('CF14');
  await expect(page.getByRole('button', { name: /Keep only/ })).toHaveCount(0);
});

test('the questions follow the piece: furniture asks no room state, kitchens ask what the work is', async ({ page }) => {
  await openForm(page, '?service=freestanding-furniture');
  await page.getByRole('radio', { name: 'A bed' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await atStep(page, /The room/);
  await expect(page.getByRole('group', { name: 'What state is the room in?' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Back' }).click();
  await page.getByRole('radio', { name: /^Kitchens/ }).check();
  await expect(page.getByRole('group', { name: 'What is the kitchen work?' })).toBeVisible();
});

test('contact details: an email or a phone is needed, and a chosen reply method needs its detail', async ({ page }) => {
  await tableToCheck(page);
  await page.getByRole('button', { name: /Change\s*your details/ }).click();
  await page.getByRole('textbox', { name: /^Email/ }).fill('');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Enter an email address or a phone number.');
  await page.getByRole('radio', { name: 'Phone call', exact: true }).check();
  await page.getByRole('textbox', { name: /^Email/ }).fill('sam@tridarn-visitor.example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Add your phone number, or choose another way to contact you.');
  await page.getByRole('textbox', { name: /^Phone/ }).fill('029 2018 0999');
  await page.getByRole('button', { name: 'Continue' }).click();
  await atStep(page, /Check & send/);
  await page.getByRole('button', { name: /Change\s*the piece/ }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The piece/ })).toBeFocused();
});

test('the done steps can be revisited from the row of drawer fronts', async ({ page }) => {
  await tableToCheck(page);
  await page.getByRole('button', { name: /The room.*change/ }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The room/ })).toBeFocused();
  await expect(page.getByLabel('Area or town')).toHaveValue('Canton');
});

test('while the business pauses requests, the form gives way to the phone and email', async ({ page }) => {
  test.skip(!isDemo(), 'uses the demo dashboard');
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/settings/inquiries');
  const toggle = page.getByRole('switch', { name: 'Take requests online' });
  await expect(toggle).toBeChecked();
  await toggle.click();
  await expect(toggle).not.toBeChecked();
  await page.locator('form').filter({ has: toggle }).getByRole('button', { name: /^Save/ }).click();
  await expect(page.getByRole('status').or(page.getByRole('alert')).filter({ hasText: /saved/i }).first()).toBeVisible();
  await page.goto('/quote/', { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { name: 'Online requests are paused' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-live-data', 'updated');
  await expect(page.locator('.quote-main').getByRole('link', { name: '029 2018 0614' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Continue' })).toHaveCount(0);
});
