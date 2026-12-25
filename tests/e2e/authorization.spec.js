import { test, expect } from '../support'

test.describe('Autorização', () => {
  const urls = ['/movies', '/tvshows', '/leads', '/companies']
  test('não deve responder sem token', { tag: '@AUT0001' }, async ({ request }) => {
    for (const url of urls) {
      const response = await request.get(process.env.BASE_API + url)
      const responseBody = await response.json()
      expect(response.status()).toBe(401)
      expect(responseBody.error).toBe('Token not provided')
    }
  })

  test('não deve responder com token inválido', { tag: '@AUT0002' }, async ({ request }) => {
    for (const url of urls) {
      const response = await request.get(process.env.BASE_API + url, {
        headers: { Authorization: 'Bearer token invalido' }
      })
      const responseBody = await response.json()
      expect(response.status()).toBe(401)
      expect(responseBody.error).toBe('Token invalid')
    }
  })
})
