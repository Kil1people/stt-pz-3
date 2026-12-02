/* eslint-env jest */

const apiIceAndFire = require('./anapioficeandfire')

jest.mock('./anapioficeandfire', () => {
    const originalModule = jest.requireActual('./anapioficeandfire');
    const resp = require('../__mocksData__/api.json')
    const book3 = require('../__mocksData__/book3.json')
    const houses = require('../__mocksData__/houses.json')
    const houseAllyrion = require('../__mocksData__/houseAllyrion.json')
    const mockResponse = (entity) => new Promise((resolve) => resolve({entity}))
    return {
        __esModule: true,
        ...originalModule,
        getListOfRestEndPoint: () => mockResponse(resp),
        getBook: (id) => mockResponse(id === 3 ? book3 : {}),
        getHouses: () => mockResponse(houses),
        getHouseByName: (name) => mockResponse(houseAllyrion.filter(h => h.name === name)),
    };
});

describe('#getListOfRestEndPoint() using Promises', () => {
    it('should load books data', () => {
        return apiIceAndFire.getListOfRestEndPoint()
            .then(data => {
                expect(data.entity.books).toBeDefined()
                expect(data.entity.books).toEqual('https://www.anapioficeandfire.com/api/books')
                expect(data.entity.houses).toBeDefined()
                expect(data.entity.houses).toEqual('https://www.anapioficeandfire.com/api/houses')
            })
    })
})

describe('#getBook(3) - /api/books/3', () => {
    it('should load "A Storm of Swords"', async () => {
        const {entity} = await apiIceAndFire.getBook(3)
        expect(entity.url).toEqual('https://www.anapioficeandfire.com/api/books/3')
        expect(entity.name).toEqual('A Storm of Swords')
        expect(entity.isbn).toEqual('978-0553106633')
        expect(entity.authors).toEqual(['George R. R. Martin'])
        expect(entity.numberOfPages).toEqual(992)
        expect(entity.publisher).toEqual('Bantam Books')
        expect(entity.country).toEqual('United States')
        expect(entity.released).toEqual('2000-10-31T00:00:00')
    })

    it('should contain lists of characters and POV characters', async () => {
        const {entity} = await apiIceAndFire.getBook(3)
        expect(Array.isArray(entity.characters)).toBe(true)
        expect(entity.characters.length).toBeGreaterThan(0)
        expect(Array.isArray(entity.povCharacters)).toBe(true)
    })

    it('should return empty object for unknown book', async () => {
        const {entity} = await apiIceAndFire.getBook(999)
        expect(entity).toEqual({})
    })
})

describe('#getHouses() - /api/houses', () => {
    it('should load list of houses', async () => {
        const {entity} = await apiIceAndFire.getHouses()
        expect(Array.isArray(entity)).toBe(true)
        expect(entity.length).toBeGreaterThan(0)
    })

    it('every house should have url and name', async () => {
        const {entity} = await apiIceAndFire.getHouses()
        entity.forEach(house => {
            expect(house.url).toMatch(/^https:\/\/www\.anapioficeandfire\.com\/api\/houses\/\d+$/)
            expect(typeof house.name).toBe('string')
            expect(house.name).not.toEqual('')
        })
    })

    it('first house should be in list of names', async () => {
        const {entity} = await apiIceAndFire.getHouses()
        expect(entity.map(h => h.name)).toContain(entity[0].name)
    })
})

describe('#getHouseByName() - House Allyrion of Godsgrace', () => {
    const NAME = 'House Allyrion of Godsgrace'

    it('should find exactly one house', async () => {
        const {entity} = await apiIceAndFire.getHouseByName(NAME)
        expect(entity).toHaveLength(1)
        expect(entity[0].name).toEqual(NAME)
    })

    it('should have correct details', async () => {
        const {entity: [house]} = await apiIceAndFire.getHouseByName(NAME)
        expect(house.url).toEqual('https://www.anapioficeandfire.com/api/houses/2')
        expect(house.region).toEqual('Dorne')
        expect(house.coatOfArms).toEqual('Gyronny Gules and Sable, a hand couped Or')
        expect(house.words).toEqual('No Foe May Pass')
        expect(house.seats).toEqual(['Godsgrace'])
        expect(house.currentLord).toEqual('https://www.anapioficeandfire.com/api/characters/298')
        expect(house.swornMembers).toContain(house.currentLord)
    })

    it('should return empty list for unknown house', async () => {
        const {entity} = await apiIceAndFire.getHouseByName('House Nobody')
        expect(entity).toEqual([])
    })
})
