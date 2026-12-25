import { test, expect } from '../support'
import { deleteMovies, deleteSeries } from '../support/database'
import data from '../support/fixtures/movies.json'
import dataSeries from '../support/fixtures/series.json'

test.describe('Página inicial', () => {
  test(
    'deve mostrar nos destaques um filme marcado como destaque',
    { tag: '@HOM0001' },
    async ({ page, request }) => {
      const movie = data.featured
      await deleteMovies(movie.title)
      await request.api.postMovie(movie)

      await page.leads.visit()
      await expect(page.getByRole('heading', { name: 'Destaques' })).toBeVisible()

      await expect(page.getByRole('img', { name: movie.title })).toBeVisible()
    }
  )

  test(
    'não deve mostrar nos destaques um filme sem destaque',
    { tag: '@HOM0002' },
    async ({ page, request }) => {
      const movie = data.not_featured
      await deleteMovies(movie.title)
      await request.api.postMovie(movie)

      const catalog = page.waitForResponse('**/catalog')
      await page.leads.visit()
      await catalog
      await expect(page.getByRole('heading', { name: 'Destaques' })).toBeVisible()

      await expect(page.getByRole('img', { name: movie.title })).not.toBeVisible()
    }
  )

  test(
    'deve mostrar nos destaques uma série marcada como destaque',
    { tag: '@HOM0003' },
    async ({ page, request }) => {
      const serie = dataSeries.featured
      await deleteSeries(serie.title)
      await request.api.postSerie(serie)

      await page.leads.visit()
      await expect(page.getByRole('heading', { name: 'Destaques' })).toBeVisible()

      await expect(page.getByRole('img', { name: serie.title })).toBeVisible()
    }
  )

  test(
    'não deve mostrar nos destaques uma série sem destaque',
    { tag: '@HOM0004' },
    async ({ page, request }) => {
      const serie = dataSeries.not_featured
      await deleteSeries(serie.title)
      await request.api.postSerie(serie)

      const catalog = page.waitForResponse('**/catalog')
      await page.leads.visit()
      await catalog
      await expect(page.getByRole('heading', { name: 'Destaques' })).toBeVisible()

      await expect(page.getByRole('img', { name: serie.title })).not.toBeVisible()
    }
  )
  // Bug: a página de assinatura (/sing-up) abre em branco
  test.fail('deve abrir a página de assinatura', { tag: '@HOM0005' }, async ({ page }) => {
    await page.leads.visit()
    await expect(page.getByRole('heading', { name: 'Destaques' })).toBeVisible()

    await page.getByRole('link', { name: 'Em breve por apenas:' }).click()
    await expect(page).toHaveURL('/sing-up')

    await expect(page.locator('#root')).not.toBeEmpty()
  })
})
