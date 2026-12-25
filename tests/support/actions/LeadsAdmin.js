import { expect } from '@playwright/test'

export class LeadsAdmin {
  constructor(page) {
    this.page = page
  }

  async visit() {
    await this.page.getByRole('link', { name: 'Leads' }).click()
    await expect(this.page.getByRole('heading', { name: 'Gestão de leads' })).toBeVisible()
  }

  async search(email) {
    await this.page.getByPlaceholder('Busque pelo email').fill(email)
    await this.page.locator('.actions button').click()
  }

  async remove(email) {
    await this.page.getByRole('row', { name: email }).getByRole('button').click()
    await this.page.locator('.confirm-removal').click()
  }
}
