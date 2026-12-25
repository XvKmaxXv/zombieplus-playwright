import { test } from '../support'

const invalidCredentials =
  'Ocorreu um erro ao tentar efetuar o login. Por favor, verifique suas credenciais e tente novamente.'

test.describe('Login do administrador', () => {
  test.beforeEach(async ({ page }) => {
    await page.login.visit()
  })

  test('deve entrar como administrador', { tag: '@LOG0001' }, async ({ page }) => {
    await page.login.submit(process.env.ADMIN_EMAIL, process.env.ADMIN_PASSWORD)

    await page.login.isLoggedIn('Admin')
  })

  test('não deve entrar com a senha incorreta', { tag: '@LOG0002' }, async ({ page }) => {
    await page.login.submit(process.env.ADMIN_EMAIL, 'senha-incorreta')

    await page.popup.haveText(invalidCredentials)
  })

  test(
    'não deve entrar quando o e-mail não é preenchido',
    { tag: '@LOG0003' },
    async ({ page }) => {
      await page.login.submit('', 'senha-qualquer')

      await page.login.alertHaveText('Campo obrigatório')
    }
  )

  test('não deve entrar quando a senha não é preenchida', { tag: '@LOG0004' }, async ({ page }) => {
    await page.login.submit(process.env.ADMIN_EMAIL, '')

    await page.login.alertHaveText('Campo obrigatório')
  })

  test(
    'não deve entrar quando nenhum campo é preenchido',
    { tag: '@LOG0005' },
    async ({ page }) => {
      await page.login.submit('', '')

      await page.login.alertHaveText(['Campo obrigatório', 'Campo obrigatório'])
    }
  )

  test('não deve entrar com um e-mail não cadastrado', { tag: '@LOG0006' }, async ({ page }) => {
    await page.login.submit('nao.cadastrado@example.com', 'senha-qualquer')

    await page.popup.haveText(invalidCredentials)
  })
})
