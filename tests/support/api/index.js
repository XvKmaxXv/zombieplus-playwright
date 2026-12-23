import { expect } from '@playwright/test'
import fs from 'fs'
import path from 'path'

const mimeTypes = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg'
}

export class Api {
  constructor(request) {
    this.baseApi = process.env.BASE_API
    this.request = request
    this.token = undefined
  }

  async setToken() {
    const response = await this.request.post(this.baseApi + '/sessions', {
      data: {
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD
      }
    })

    expect(response.ok()).toBeTruthy()
    const body = await response.json()
    this.token = 'Bearer ' + body.token
  }

  async postLead(lead) {
    const response = await this.request.post(this.baseApi + '/leads', { data: lead })
    expect(response.ok()).toBeTruthy()
  }

  async postMovie(movie) {
    await this.postContent('/movies', movie)
  }

  async postSerie(serie) {
    await this.postContent('/tvshows', serie, { seasons: serie.seasons })
  }

  async postContent(route, content, extraFields = {}) {
    const companyId = await this.getCompanyIdByName(content.company)

    const response = await this.request.post(this.baseApi + route, {
      headers: { Authorization: this.token },
      multipart: {
        title: content.title,
        overview: content.overview,
        company_id: companyId,
        release_year: content.release_year,
        featured: content.featured,
        cover: this.getCover(content.cover),
        ...extraFields
      }
    })

    expect(response.ok()).toBeTruthy()
  }

  getCover(cover) {
    const filePath = path.join(__dirname, '..', 'fixtures', cover)

    return {
      name: path.basename(filePath),
      mimeType: mimeTypes[path.extname(filePath).toLowerCase()],
      buffer: fs.readFileSync(filePath)
    }
  }

  async getCompanyIdByName(companyName) {
    const response = await this.request.get(this.baseApi + '/companies', {
      headers: { Authorization: this.token },
      params: { name: companyName }
    })

    expect(response.ok()).toBeTruthy()
    const body = await response.json()
    return body.data[0].id
  }
}
