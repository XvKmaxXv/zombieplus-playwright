import {expect } from '@playwright/test';
export class LandingPage {

    constructor(page) {
        this.page = page
    }

    async visit() {
        await this.page.goto('http://localhost:3000/')
    }

    async openModal() {
        //await page.click('//button[text()="Aperte o play... se tiver coragem"]')
        await this.page.getByRole('button', { name: /Aperte o play/ }).click()
        await expect(
            this.page.getByTestId('modal').getByRole('heading')
        ).toHaveText('Fila de espera')

    }

    async submitLeadForm(name , email) {
        //await page.locator('input[name=name]').fill('Matheus Peyerl')
        //await page.locator('input[placeholder="Seu nome completo"]').fill('Matheus Peyerl')
        await this.page.getByPlaceholder('Informe seu nome').fill(name)
        await this.page.locator('#email').fill(email)
        await this.page.getByTestId('modal').
            getByText('Quero entrar na fila!').click()
        //await page.getByText('seus dados conosco').click()
        //const contetn =  await page.content()
        // console.log(contetn)
    }

    async alertHaveText(target) {
        await expect(this.page.locator('.alert')).toHaveText(target)
    }
}
