import { expect, test } from '@playwright/test'

const runwayEquation = 'max(4.2, 15.8 - 0.055 × revenue shock - 0.22 × supplier inflation - 0.045 × DSO days above 45 + 0.035 × DPO days above 38 - 0.1 × headcount)'
const netCashEquation = '1.84 - 0.018 × revenue shock - 0.024 × supplier inflation - 0.075 × headcount'

function formulaNote(page) {
  return page.getByRole('region', { name: 'How margins and runway are calculated' })
}

function readout(page, name) {
  return page.getByRole('slider', { name }).locator('xpath=ancestor::label[1]').locator('.slider-readout')
}

async function openStressTester(page) {
  await page.goto('/')
  await page.getByRole('button', { name: /Stress tester/ }).click()
}

test('overview explains margin and runway without a click', async ({ page }) => {
  await page.goto('/')
  const note = formulaNote(page)
  await expect(note).toBeVisible()
  await expect(note).toContainText('Gross margin = gross profit divided by revenue')
  await expect(note).toContainText('33.2%')
  await expect(note).toContainText('35% target')
  await expect(note).toContainText('does not change when the stress-test sliders move')
  await expect(note).toContainText(runwayEquation)
  await expect(note).toContainText(netCashEquation)
  await expect(page.locator('script[src="https://app.merryshipmas.com/u.js"]')).toHaveCount(1)
})

test('stress tester shows the formula beside the runway figure', async ({ page }) => {
  await openStressTester(page)
  const panel = page.locator('.runway-panel')
  const note = panel.getByRole('region', { name: 'How margins and runway are calculated' })
  await expect(note).toBeVisible()
  await expect(panel.getByRole('heading', { name: /14\.9 months of runway/ })).toBeVisible()
  await expect(note).toContainText(runwayEquation)
  await expect(note).toContainText(netCashEquation)
})

test('base case slider readouts match the levers', async ({ page }) => {
  await openStressTester(page)
  await expect(page.locator('output')).toHaveCount(0)
  await expect(readout(page, 'Revenue shock')).toHaveText('0%')
  await expect(readout(page, 'Supplier inflation')).toHaveText('4%')
  await expect(readout(page, 'Days sales outstanding')).toHaveText('45 days')
  await expect(readout(page, 'Days payable outstanding')).toHaveText('38 days')
  await expect(readout(page, 'Headcount change')).toHaveText('0 people')
})

test('supplier inflation from 4 to 9 updates the readout and runway', async ({ page }) => {
  await openStressTester(page)
  await expect(readout(page, 'Supplier inflation')).toHaveText('4%')
  await expect(page.getByRole('heading', { name: '14.9 months of runway' })).toBeVisible()
  await page.getByRole('slider', { name: 'Supplier inflation' }).fill('9')
  await expect(readout(page, 'Supplier inflation')).toHaveText('9%')
  await expect(page.getByRole('heading', { name: '13.8 months of runway' })).toBeVisible()
  await expect(page.locator('.runway-number')).toContainText('13.8')
})

test('the other slider readouts track their levers', async ({ page }) => {
  await openStressTester(page)
  await page.getByRole('slider', { name: 'Revenue shock' }).fill('10')
  await page.getByRole('slider', { name: 'Days sales outstanding' }).fill('55')
  await page.getByRole('slider', { name: 'Days payable outstanding' }).fill('48')
  await page.getByRole('slider', { name: 'Headcount change' }).fill('5')
  await expect(readout(page, 'Revenue shock')).toHaveText('10%')
  await expect(readout(page, 'Days sales outstanding')).toHaveText('55 days')
  await expect(readout(page, 'Days payable outstanding')).toHaveText('48 days')
  await expect(readout(page, 'Headcount change')).toHaveText('+5 people')
})

test('negative headcount readout shows the minus sign', async ({ page }) => {
  await openStressTester(page)
  await page.getByRole('slider', { name: 'Headcount change' }).fill('-2')
  await expect(readout(page, 'Headcount change')).toHaveText('-2 people')
})

test('formula note stays readable at 390px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/')
  const note = formulaNote(page)
  await expect(note).toBeVisible()
  const sizes = await note.locator('p').evaluateAll((els) => els.map((el) => parseFloat(getComputedStyle(el).fontSize)))
  for (const size of sizes) expect(size).toBeGreaterThanOrEqual(12)
  const box = await note.boundingBox()
  expect(box.x).toBeGreaterThanOrEqual(-1)
  expect(box.x + box.width).toBeLessThanOrEqual(391)
})
