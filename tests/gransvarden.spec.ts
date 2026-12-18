import { test, expect } from '@playwright/test';

const formular = `
<form id="f">
  <label for="inkomst">Årsinkomst (kr)</label>
  <input id="inkomst" name="inkomst">
  <button type="submit">Beräkna</button>
  <p id="meddelande" role="status"></p>
</form>
@
<script>
  document.getElementById('f').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = document.getElementById('inkomst').value.replaceAll(' ', '');
    const n = Number(v);
    const msg = document.getElementById('meddelande');
    if (v === '') msg.textContent = 'Fyll i inkomst';
    else if (!Number.isInteger(n)) msg.textContent = 'Ange ett heltal';
    else if (n < 1 || n > 2000000) msg.textContent = 'Inkomsten måste vara mellan 1 och 2 000 000 kr';
    else msg.textContent = 'OK';
  });
</script>`;

const fall = [
  { varde: '',        forvantat: 'Fyll i inkomst' },
  { varde: '0',       forvantat: 'mellan 1 och' },
  { varde: '1',       forvantat: 'OK' },
  { varde: '2000000', forvantat: 'OK' },
  { varde: '2000001', forvantat: 'mellan 1 och' },
  { varde: '12.5',    forvantat: 'Ange ett heltal' },
  { varde: 'abc',     forvantat: 'Ange ett heltal' },
  { varde: '450 000', forvantat: 'OK' },
];

for (const { varde, forvantat } of fall) {
  test(`inkomst "${varde}" ger "${forvantat}"`, async ({ page }) => {
    await page.setContent(formular);
    await page.getByLabel('Årsinkomst (kr)').fill(varde);
    await page.getByRole('button', { name: 'Beräkna' }).click();
    await expect(page.getByRole('status')).toContainText(forvantat);
  });
}