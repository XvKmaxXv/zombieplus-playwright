import { expect } from '@playwright/test'

export class Series {
  constructor(page) {
    this.page = page
  }

  async visit() {
    await this.page.getByRole('link', { name: 'Séries de TV' }).click()
  }

  async goForm() {
    await this.page.locator('a[href$="register"]').click()
  }

  async submit() {
    await this.page.getByRole('button', { name: 'Cadastrar' }).click()
  }

  async create(serie) {
    await this.goForm()
    await this.page.locator('#title').fill(serie.title)
    await this.page.getByLabel('Sinopse').fill(serie.overview)

    await this.selectOption('#select_company_id', serie.company)
    await this.selectOption('#select_year', serie.release_year)

    await this.page.getByLabel('Temporadas').fill(serie.seasons.toString())
    await this.page
      .locator('input[name=cover]')
      .setInputFiles('tests/support/fixtures' + serie.cover)

    if (serie.featured) {
      await this.page.locator('.featured .react-switch').click()
    }

    await this.submit()
  }

  async selectOption(field, option) {
    await this.page.locator(`${field} .react-select__dropdown-indicator`).click()
    await this.page.locator('.react-select__option').filter({ hasText: option }).click()
  }

  async search(target) {
    await this.page.getByPlaceholder('Busque pelo nome').fill(target)
    await this.page.locator('.actions button').click()
  }

  async remove(title) {
    await this.page.getByRole('row', { name: title }).getByRole('button').click()
    await this.page.locator('.confirm-removal').click()
  }

  async tableHave(content) {
    await expect(this.page.getByRole('row')).toContainText(content)
  }

  async alertHaveText(target) {
    await expect(this.page.locator('.alert')).toHaveText(target)
  }
}
