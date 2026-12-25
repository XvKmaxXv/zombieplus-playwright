import { test, expect } from '../support'
import { deleteMovies } from '../support/database'
import data from '../support/fixtures/movies.json'

test.describe('Filmes', () => {
  test('deve cadastrar um novo filme', { tag: '@MOV0001' }, async ({ page }) => {
    const movie = data.create
    await deleteMovies(movie.title)

    await page.login.asAdmin()
    await page.movies.create(movie)

    await page.popup.haveText(`O filme '${movie.title}' foi adicionado ao catálogo.`)
  })

  test('deve remover um filme', { tag: '@MOV0002' }, async ({ page, request }) => {
    const movie = data.to_remove
    await deleteMovies(movie.title)
    await request.api.postMovie(movie)

    await page.login.asAdmin()
    await page.movies.remove(movie.title)

    await page.popup.haveText('Filme removido com sucesso.')
    await page.popup.clickOk()
    await expect(page.getByRole('row', { name: movie.title })).toHaveCount(0)
  })

  test(
    'não deve cadastrar quando os campos obrigatórios não são preenchidos',
    { tag: '@MOV0003' },
    async ({ page }) => {
      await page.login.asAdmin()
      await page.movies.goForm()
      await page.movies.submit()

      await page.movies.alertHaveText([
        'Campo obrigatório',
        'Campo obrigatório',
        'Campo obrigatório',
        'Campo obrigatório'
      ])
    }
  )

  test(
    'não deve cadastrar quando o título já existe',
    { tag: '@MOV0004' },
    async ({ page, request }) => {
      const movie = data.duplicate
      await deleteMovies(movie.title)
      await request.api.postMovie(movie)

      await page.login.asAdmin()
      await page.movies.create(movie)

      await page.popup.haveText(
        `O título '${movie.title}' já consta em nosso catálogo. Por favor, verifique se há necessidade de atualizações ou correções para este item.`
      )
    }
  )

  test('deve buscar filmes pelo termo zumbi', { tag: '@MOV0005' }, async ({ page, request }) => {
    const movies = data.search
    await deleteMovies(...movies.data.map(movie => movie.title))

    for (const movie of movies.data) {
      await request.api.postMovie(movie)
    }

    await page.login.asAdmin()
    await page.movies.search(movies.input)

    await page.movies.tableHave(movies.outputs)
  })

  test(
    'deve avisar quando nenhum filme é encontrado',
    { tag: '@MOV0006' },
    async ({ page, request }) => {
      const movie = data.create
      await deleteMovies(movie.title)
      await request.api.postMovie(movie)

      await page.login.asAdmin()
      await page.movies.search('Filme Ficticio')

      await expect(page.getByText('Nenhum registro encontrado!')).toBeVisible()
    }
  )
})
