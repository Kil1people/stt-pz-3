/* eslint-env jest */
import {getProduct} from './productApi'

const product = {id: 1, name: 'Laptop', price: 999.99}

describe('getProduct(id)', () => {
    beforeEach(() => {
        global.fetch = jest.fn()
    })

    afterEach(() => {
        jest.clearAllMocks()
    })

    it('returns product JSON on success (status 200)', async () => {
        const json = jest.fn().mockResolvedValue(product)
        fetch.mockResolvedValue({ok: true, status: 200, json})

        const result = await getProduct(1)

        expect(result).toEqual(product)
        expect(json).toHaveBeenCalledTimes(1)
    })

    it('calls fetch once with correct URL', async () => {
        fetch.mockResolvedValue({ok: true, status: 200, json: async () => product})

        await getProduct(42)

        expect(fetch).toHaveBeenCalledTimes(1)
        expect(fetch).toHaveBeenCalledWith('/api/products/42')
    })

    it('throws on HTTP 404', async () => {
        fetch.mockResolvedValue({ok: false, status: 404, json: async () => ({})})

        await expect(getProduct(999)).rejects.toThrow('HTTP error! status: 404')
        expect(fetch).toHaveBeenCalledTimes(1)
        expect(fetch).toHaveBeenCalledWith('/api/products/999')
    })

    it('propagates network error (mockRejectedValue)', async () => {
        fetch.mockRejectedValue(new Error('Network error'))

        await expect(getProduct(1)).rejects.toThrow('Network error')
        expect(fetch).toHaveBeenCalledTimes(1)
    })

    it('mocks are cleared between tests', () => {
        expect(fetch).not.toHaveBeenCalled()
    })
})
