import { test, expect } from '../support'

test.describe('Sessão', () => {
  test('deve sair do painel e pedir login de novo', { tag: '@SES0001' }, async ({ page }) => {
    await page.login.asAdmin()

    await page.getByRole('link', { name: 'Sair' }).click()
    await expect(page).toHaveURL('/')

    await page.goto('/admin')

    await expect(page.getByRole('textbox', { name: 'E-mail' })).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Senha' })).toBeVisible()
  })

  test('não deve abrir o painel sem login', { tag: '@SES0002' }, async ({ page }) => {
    const urls = ['/admin/tvshows', '/admin/leads', '/admin/movies']
    for (const url of urls) {
      await page.goto(url)
      await expect(page).toHaveURL('/')
    }
  })
})
