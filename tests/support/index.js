import { test as base, expect } from '@playwright/test'
import { Leads } from './actions/Leads'
import { Login } from './actions/Login'
import { Movies } from './actions/Movies'
import { Series } from './actions/Series'
import { Popup } from './actions/Components'
import { Api } from './api'
import { LeadsAdmin } from './actions/LeadsAdmin'

const test = base.extend({
  page: async ({ page }, use) => {
    page.leads = new Leads(page)
    page.login = new Login(page)
    page.movies = new Movies(page)
    page.series = new Series(page)
    page.popup = new Popup(page)
    page.leadsAdmin = new LeadsAdmin(page)

    await use(page)
  },
  request: async ({ request }, use) => {
    request.api = new Api(request)
    await request.api.setToken()

    await use(request)
  }
})

export { test, expect }
