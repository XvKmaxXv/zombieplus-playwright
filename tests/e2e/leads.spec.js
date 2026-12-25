import { faker } from '@faker-js/faker'
import { test } from '../support'
import { deleteLeads } from '../support/database'

test.describe('Fila de espera', () => {
  test.beforeAll(async () => {
    await deleteLeads()
  })

  test.beforeEach(async ({ page }) => {
    await page.leads.visit()
    await page.leads.openModal()
  })

  test('deve cadastrar um lead na fila de espera', { tag: '@LED0001' }, async ({ page }) => {
    await page.leads.submitLeadForm(faker.person.fullName(), faker.internet.email())

    await page.popup.haveText(
      'Agradecemos por compartilhar seus dados conosco. Em breve, nossa equipe entrará em contato.'
    )
  })

  test(
    'não deve cadastrar quando o e-mail já existe',
    { tag: '@LED0002' },
    async ({ page, request }) => {
      const lead = { name: faker.person.fullName(), email: faker.internet.email() }
      await request.api.postLead(lead)

      await page.leads.submitLeadForm(lead.name, lead.email)

      await page.popup.haveText(
        'Verificamos que o endereço de e-mail fornecido já consta em nossa lista de espera. Isso significa que você está um passo mais perto de aproveitar nossos serviços.'
      )
    }
  )

  test('não deve cadastrar quando o e-mail é inválido', { tag: '@LED0003' }, async ({ page }) => {
    await page.leads.submitLeadForm('Lead de Teste', 'lead.testeexample.com')

    await page.leads.alertHaveText('Email incorreto')
  })

  test(
    'não deve cadastrar quando o nome não é preenchido',
    { tag: '@LED0004' },
    async ({ page }) => {
      await page.leads.submitLeadForm('', 'lead.teste@example.com')

      await page.leads.alertHaveText('Campo obrigatório')
    }
  )

  test(
    'não deve cadastrar quando o e-mail não é preenchido',
    { tag: '@LED0005' },
    async ({ page }) => {
      await page.leads.submitLeadForm('Lead de Teste', '')

      await page.leads.alertHaveText('Campo obrigatório')
    }
  )

  test(
    'não deve cadastrar quando nenhum campo é preenchido',
    { tag: '@LED0006' },
    async ({ page }) => {
      await page.leads.submitLeadForm('', '')

      await page.leads.alertHaveText(['Campo obrigatório', 'Campo obrigatório'])
    }
  )

  // Bug: a fila aceita o mesmo e-mail em letras maiúsculas
  test.fail(
    'não deve cadastrar o mesmo e-mail em letras maiúsculas',
    { tag: '@LED0007' },
    async ({ page, request }) => {
      const lead = { name: faker.person.fullName(), email: faker.internet.email().toLowerCase() }
      await request.api.postLead(lead)

      await page.leads.submitLeadForm(lead.name, lead.email.toUpperCase())

      await page.popup.haveText(
        'Verificamos que o endereço de e-mail fornecido já consta em nossa lista de espera. Isso significa que você está um passo mais perto de aproveitar nossos serviços.'
      )
    }
  )
})
