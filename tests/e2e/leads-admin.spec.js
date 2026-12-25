import { faker } from '@faker-js/faker'
import { test, expect } from '../support'
import { deleteLeads } from '../support/database'

test.describe('Gestão de leads', () => {
  test.beforeAll(async () => {
    await deleteLeads()
  })

  test(
    'deve mostrar o nome e o e-mail do lead cadastrado',
    { tag: '@GLD0001' },
    async ({ page, request }) => {
      const lead = { name: faker.person.fullName(), email: faker.internet.email() }
      await request.api.postLead(lead)

      await page.login.asAdmin()
      await page.leadsAdmin.visit()

      await expect(page.getByRole('row', { name: lead.email })).toContainText(lead.name)
    }
  )
  test('deve buscar um lead pelo e-mail', { tag: '@GLD0002' }, async ({ page, request }) => {
    const lead = { name: faker.person.fullName(), email: faker.internet.email() }
    const leadSecond = { name: faker.person.fullName(), email: faker.internet.email() }
    await request.api.postLead(lead)
    await request.api.postLead(leadSecond)

    await page.login.asAdmin()
    await page.leadsAdmin.visit()
    await page.leadsAdmin.search(leadSecond.email)

    await expect(page.getByRole('row')).toHaveCount(1)
    await expect(page.getByRole('row', { name: leadSecond.email })).toContainText(leadSecond.name)
  })

  test('deve remover um lead', { tag: '@GLD0003' }, async ({ page, request }) => {
    const lead = { name: faker.person.fullName(), email: faker.internet.email() }
    await request.api.postLead(lead)

    await page.login.asAdmin()
    await page.leadsAdmin.visit()
    await expect(page.getByRole('row', { name: lead.email })).toContainText(lead.name)
    await page.leadsAdmin.remove(lead.email)
    await page.popup.haveText('Lead removido com sucesso.')
    await page.popup.clickOk()

    await expect(page.getByRole('row', { name: lead.email })).toHaveCount(0)
  })

  test(
    'deve avisar quando nenhum lead é encontrado',
    { tag: '@GLD0004' },
    async ({ page, request }) => {
      const lead = { name: faker.person.fullName(), email: faker.internet.email() }
      await request.api.postLead(lead)

      await page.login.asAdmin()
      await page.leadsAdmin.visit()
      await page.leadsAdmin.search('nao.existe@example.com')

      await expect(page.getByText('Nenhum lead encontrado!')).toBeVisible()
    }
  )
})
