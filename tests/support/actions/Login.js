import { expect } from '@playwright/test'

export class Login {
  constructor(page) {
    this.page = page
  }

  async asAdmin() {
    await this.visit()
    await this.submit(process.env.ADMIN_EMAIL, process.env.ADMIN_PASSWORD)
    await this.isLoggedIn('Admin')
  }

  async visit() {
    await this.page.goto('/admin/login')
    await expect(this.page.locator('.login-form')).toBeVisible()
  }

  async submit(email, password) {
    await this.page.getByPlaceholder('E-mail').fill(email)
    await this.page.getByPlaceholder('Senha').fill(password)
    await this.page.getByText('Entrar').click()
  }

  async alertHaveText(text) {
    await expect(this.page.locator('span[class$=alert]')).toHaveText(text)
  }

  async isLoggedIn(username) {
    await expect(this.page.locator('.logged-user')).toHaveText(`Olá, ${username}`)
  }
}
