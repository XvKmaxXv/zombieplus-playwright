const { expect } = require('@playwright/test')

export class Series {
    constructor(page) {
        this.page = page
    }

    async create(serie) {

        await this.goForm()
        await this.page.locator('#title').fill(serie.title)
        //await this.page.locator('#overview').fill(overview)
        await this.page.getByLabel('Sinopse').fill(serie.overview)
        await this.page.locator('#select_company_id .react-select__dropdown-indicator')
            .click()

        await this.page.locator('.react-select__option')
            .filter({ hasText: serie.company })
            .click()

        await this.page.locator('#select_year .react-select__dropdown-indicator')
            .click()

        await this.page.locator('.react-select__option')
            .filter({ hasText: serie.release_year })
            .click()

        await this.page.getByLabel('Temporadas').fill(serie.seasons.toString())

        await this.page.locator('input[name=cover]')
            .setInputFiles('tests/support/fixtures' + serie.cover)


        if (serie.featured) {
            await this.page.locator('.featured .react-switch').click()
        }    
        

        await this.submit()
    }

    async acessSeries() {
        await this.page.getByRole('link', { name: 'Séries de TV' }).click()


    }

    async goForm() {
        await this.page.locator('a[href$="register"]').click()
    }

    async submit() {
        await this.page.getByRole('button' , {name: 'Cadastrar'}).click()
    }

    async remove(title) {
        await this.page.getByRole('row' ,  {name: title}).getByRole('button').click()
        await this.page.click('.confirm-removal')
    }

    async alertHaveText(target) {
        await expect(this.page.locator('.alert')).toHaveText(target)
    }

    async search (target) {
        await this.page.getByPlaceholder('Busque pelo nome').fill(target)
        await this.page.click('.actions button')
    }

    async tableHave(content) {
        const rows = this.page.getByRole('row')
        await expect(rows).toContainText(content)
    }

    async remove(title) {
        await this.page.getByRole('row' ,  {name: title}).getByRole('button').click()
        await this.page.click('.confirm-removal')
    }

}
