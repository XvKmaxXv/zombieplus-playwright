import { expect } from '@playwright/test'

export class Popup {
  constructor(page) {
    this.page = page
  }

  async haveText(message) {
    await expect(this.page.locator('.swal2-html-container')).toHaveText(message)
  }

  async clickOk() {
    await this.page.getByRole('button', { name: 'Ok' }).click()
    await expect(this.page.locator('.swal2-container')).toHaveCount(0)
  }
}
