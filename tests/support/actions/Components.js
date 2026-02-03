const {expect} = require('@playwright/test')

export class Toast {

    constructor(page) {
        this.page = page
    }

    async containText (message) {
        const toats = this.page.locator('.toast')
        await expect(toats).toContainText(message)
        await expect(toats).not.toBeVisible({ timeout: 70000 })
        //await page.waitForTimeout(3000)

    }

}
