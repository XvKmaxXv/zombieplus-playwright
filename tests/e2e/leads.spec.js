const { test , expect } = require('../support')
const { faker } = require('@faker-js/faker')


test('deve cadastrar um lead na fila de espera', async ({ page }) => {
  const leadName = faker.person.fullName()
  const leadEmail = faker.internet.email()

  await page.landing.visit()
  await page.landing.openModal()
  await page.landing.submitLeadForm(leadName,leadEmail)
  const toastText = 'Agradecemos por compartilhar seus dados conosco. Em breve, nossa equipe entrará em contato!'
  await page.toast.containText(toastText)

});


test('nao deve cadastrar um lead quando o email ja existe', async ({ page , request }) => {
  const leadName = faker.person.fullName()
  const leadEmail = faker.internet.email()

  const newLead = await request.post('http://localhost:3333/leads', {
    data: {
      name: leadName,
      email: leadEmail
    }
  })

  expect(newLead.ok()).toBeTruthy()

  await page.landing.visit()
  await page.landing.openModal()
  await page.landing.submitLeadForm(leadName,leadEmail)
  const toastText = 'O endereço de e-mail fornecido já está registrado em nossa fila de espera.'
  await page.toast.containText(toastText)

});

test('nao deve cadastrar com email incorreto', async ({ page }) => {
  await page.landing.visit()
  await page.landing.openModal()
  await page.landing.submitLeadForm('Matheus Peyerl','matheusdatamais.com.br')
  await page.landing.alertHaveText('Email incorreto')

  
});

test('nao deve cadastrar quando o nome nao é preenchido', async ({ page }) => {
  await page.landing.visit()
  await page.landing.openModal()
  await page.landing.submitLeadForm('','matheus@datamais.com.br')
  await page.landing.alertHaveText('Campo obrigatório')

  
});

test('nao deve cadastrar quando o email nao é preenchido', async ({ page }) => {
  await page.landing.visit()
  await page.landing.openModal()
  await page.landing.submitLeadForm('Matheus Peyerl','')
  await page.landing.alertHaveText('Campo obrigatório')

  
});

test('nao deve cadastrar quando nenhum campo nao é preenchido', async ({ page }) => {
  await page.landing.visit()
  await page.landing.openModal()
  await page.landing.submitLeadForm('','')
  await page.landing.alertHaveText([
    'Campo obrigatório' ,
    'Campo obrigatório'
  ])
});

