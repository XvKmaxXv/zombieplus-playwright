require('dotenv').config()

const {expect} = require('@playwright/test')
import fs from 'fs'
import path from 'path'

export class Api {
    constructor(request) {
        this.baseApi = process.env.BASE_API
        this.request = request
        this.token = undefined
    }

    

    async setToken() {
        const response = await this.request.post(this.baseApi +'/sessions' , {
            data: {
                email: 'admin@zombieplus.com',
                password: 'pwd123'
            }
        })
    
        expect(response.ok()).toBeTruthy()
        const body = JSON.parse(await response.text())
        this.token = 'Bearer ' + body.token

        console.log (this.token)
    }

    async postMovie(movie) {
        
        const compaId = await this.getCompanyIdByName(movie.company)
        const filePath = path.join(__dirname, '..','fixtures', movie.cover)
        //console.log(movie)
        const response = await this.request.post(this.baseApi +'/movies' , {
            headers: {
                Authorization: this.token ,
                ContentType: 'multipart/form-data' ,
                Accept: 'application/json, text/plain, */*'
            } ,
            multipart: {
                title: movie.title,
                overview: movie.overview, 
                company_id: compaId,
                release_year: movie.release_year,
                featured: movie.featured ,
                cover: {
                    name: path.basename(filePath),
                    mimeType: (() => {
                        const ext = path.extname(filePath).toLowerCase()
                        if (ext === '.png') return 'image/png'
                        if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg'
                        throw new Error(`Formato de imagem não suportado: ${ext}`)
                      })(),
                    buffer: fs.readFileSync(filePath)     // lê o arquivo pelo caminho
            }
            }
        })

        expect(response.ok()).toBeTruthy()
    }

    async getCompanyIdByName(companyName) {

        const response = await this.request.get(this.baseApi +'/companies' , {
            headers: {
                Authorization: this.token
               
            } , 
            params: {
                name: companyName
            }
        })

        expect(response.ok()).toBeTruthy()

        const body = JSON.parse(await response.text())

        return body.data[0].id
    }

    async postSerie(serie) {

        const compaId = await this.getCompanyIdByName(serie.company)
        const filePath = path.join(__dirname, '..','fixtures', serie.cover)

        //console.log(filePath) 
        //console.log('TESTE SERIE- '+serie.cover)
        const response = await this.request.post(this.baseApi +'/tvshows' , {
            headers: {
                Authorization: this.token ,
                ContentType: 'multipart/form-data' ,
                Accept: 'application/json, text/plain, */*'
            } ,
            multipart: {
                title: serie.title,
                overview: serie.overview, 
                company_id: compaId,
                release_year: serie.release_year,
                featured: serie.featured ,
                seasons: serie.seasons ,
                cover: {
                    name: path.basename(filePath),
                    mimeType: (() => {
                        const ext = path.extname(filePath).toLowerCase()
                        if (ext === '.png') return 'image/png'
                        if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg'
                        throw new Error(`Formato de imagem não suportado: ${ext}`)
                      })(),
                    buffer: fs.readFileSync(filePath)     // lê o arquivo pelo caminho
            }
            }
        })

        expect(response.ok()).toBeTruthy()
    }


}
