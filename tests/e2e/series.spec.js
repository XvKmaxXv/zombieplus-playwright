import { test, expect } from '../support'
import { deleteSeries } from '../support/database'
import data from '../support/fixtures/series.json'

test.describe('Séries', () => {
  test('deve cadastrar novas séries', { tag: '@SER0001' }, async ({ page }) => {
    const series = data.create.data
    await deleteSeries(...series.map(serie => serie.title))

    await page.login.asAdmin()
    await page.series.visit()

    for (const serie of series) {
      await page.series.create(serie)
      await page.popup.haveText(`A série '${serie.title}' foi adicionada ao catálogo.`)
      await page.popup.clickOk()
    }
  })

  test('deve remover uma série', { tag: '@SER0002' }, async ({ page, request }) => {
    const serie = data.to_remove
    await deleteSeries(serie.title)
    await request.api.postSerie(serie)

    await page.login.asAdmin()
    await page.series.visit()
    await page.series.remove(serie.title)

    await page.popup.haveText('Série removida com sucesso.')
    await page.popup.clickOk()
    await expect(page.getByRole('row', { name: serie.title })).toHaveCount(0)
  })

  test(
    'não deve cadastrar quando os campos obrigatórios não são preenchidos',
    { tag: '@SER0003' },
    async ({ page }) => {
      await page.login.asAdmin()
      await page.series.visit()
      await page.series.goForm()
      await page.series.submit()

      await page.series.alertHaveText([
        'Campo obrigatório',
        'Campo obrigatório',
        'Campo obrigatório',
        'Campo obrigatório',
        'Campo obrigatório (apenas números)'
      ])
    }
  )

  test(
    'não deve cadastrar quando o título já existe',
    { tag: '@SER0004' },
    async ({ page, request }) => {
      const serie = data.duplicate
      await deleteSeries(serie.title)
      await request.api.postSerie(serie)

      await page.login.asAdmin()
      await page.series.visit()
      await page.series.create(serie)

      await page.popup.haveText(
        `O título '${serie.title}' já consta em nosso catálogo. Por favor, verifique se há necessidade de atualizações ou correções para este item.`
      )
    }
  )

  test('deve buscar séries pelo termo walking', { tag: '@SER0005' }, async ({ page, request }) => {
    const series = data.search
    await deleteSeries(...series.data.map(serie => serie.title))

    for (const serie of series.data) {
      await request.api.postSerie(serie)
    }

    await page.login.asAdmin()
    await page.series.visit()
    await page.series.search(series.input)

    await page.series.tableHave(series.outputs)
  })

  test(
    'deve avisar quando nenhuma série é encontrada',
    { tag: '@SER0006' },
    async ({ page, request }) => {
      const serie = data.featured
      await deleteSeries(serie.title)
      await request.api.postSerie(serie)

      await page.login.asAdmin()
      await page.series.visit()
      await page.series.search('Serie Ficticia')

      await expect(page.getByText('Nenhum registro encontrado!')).toBeVisible()
    }
  )
})
