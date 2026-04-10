import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import App from './App.vue'

describe('App.vue computed properties', () => {
  let wrapper

  beforeEach(() => {
    Storage.prototype.setItem = vi.fn()
    Storage.prototype.getItem = vi.fn(() => null)
    wrapper = mount(App)
  })

  describe('scores computed', () => {
    it('should calculate scores correctly for boundary value 1', async () => {
      await wrapper.vm.updateAnswer({ index: 0, value: 1 })
      expect(wrapper.vm.scores.eScore).toBe(3)
      expect(wrapper.vm.scores.iScore).toBe(0)
    })

    it('should calculate scores correctly for boundary value 3', async () => {
      await wrapper.vm.updateAnswer({ index: 0, value: 3 })
      expect(wrapper.vm.scores.eScore).toBe(1)
      expect(wrapper.vm.scores.iScore).toBe(0)
    })

    it('should calculate scores correctly for boundary value 4', async () => {
      await wrapper.vm.updateAnswer({ index: 0, value: 4 })
      expect(wrapper.vm.scores.eScore).toBe(0)
      expect(wrapper.vm.scores.iScore).toBe(1)
    })

    it('should calculate scores correctly for boundary value 5', async () => {
      await wrapper.vm.updateAnswer({ index: 0, value: 5 })
      expect(wrapper.vm.scores.eScore).toBe(0)
      expect(wrapper.vm.scores.iScore).toBe(2)
    })

    it('should calculate all E scores correctly', async () => {
      for (let i = 0; i < 20; i++) {
        await wrapper.vm.updateAnswer({ index: i, value: 1 })
      }
      expect(wrapper.vm.scores.eScore).toBe(60)
      expect(wrapper.vm.scores.iScore).toBe(0)
    })

    it('should calculate all I scores correctly', async () => {
      for (let i = 0; i < 20; i++) {
        await wrapper.vm.updateAnswer({ index: i, value: 5 })
      }
      expect(wrapper.vm.scores.eScore).toBe(0)
      expect(wrapper.vm.scores.iScore).toBe(40)
    })

    it('should calculate balanced scores correctly', async () => {
      for (let i = 0; i < 10; i++) {
        await wrapper.vm.updateAnswer({ index: i, value: 1 })
      }
      for (let i = 10; i < 20; i++) {
        await wrapper.vm.updateAnswer({ index: i, value: 5 })
      }
      expect(wrapper.vm.scores.eScore).toBe(30)
      expect(wrapper.vm.scores.iScore).toBe(20)
    })
  })

  describe('personality computed', () => {
    it('should return highE when ePercentage >= 70', async () => {
      for (let i = 0; i < 20; i++) {
        await wrapper.vm.updateAnswer({ index: i, value: 1 })
      }
      expect(wrapper.vm.personality.type).toBe('外向型')
    })

    it('should return moderateE when ePercentage >= 55 and < 70', async () => {
      for (let i = 0; i < 10; i++) {
        await wrapper.vm.updateAnswer({ index: i, value: 1 })
      }
      for (let i = 10; i < 20; i++) {
        await wrapper.vm.updateAnswer({ index: i, value: 5 })
      }
      const eScore = 10 * 3
      const iScore = 10 * 2
      const total = eScore + iScore
      const ePercentage = Math.round((eScore / total) * 100)
      expect(ePercentage).toBeGreaterThanOrEqual(55)
      expect(ePercentage).toBeLessThan(70)
      expect(wrapper.vm.personality.type).toBe('偏外向型')
    })

    it('should return balanced when ePercentage is between 45 and 55', async () => {
      for (let i = 0; i < 8; i++) {
        await wrapper.vm.updateAnswer({ index: i, value: 1 })
      }
      for (let i = 8; i < 20; i++) {
        await wrapper.vm.updateAnswer({ index: i, value: 5 })
      }
      const eScore = 8 * 3
      const iScore = 12 * 2
      const total = eScore + iScore
      const ePercentage = Math.round((eScore / total) * 100)
      expect(ePercentage).toBeGreaterThan(45)
      expect(ePercentage).toBeLessThan(55)
      expect(wrapper.vm.personality.type).toBe('平衡型')
    })

    it('should return moderateI when ePercentage <= 45 and > 30', async () => {
      for (let i = 0; i < 5; i++) {
        await wrapper.vm.updateAnswer({ index: i, value: 1 })
      }
      for (let i = 5; i < 20; i++) {
        await wrapper.vm.updateAnswer({ index: i, value: 5 })
      }
      const eScore = 5 * 3
      const iScore = 15 * 2
      const total = eScore + iScore
      const ePercentage = Math.round((eScore / total) * 100)
      expect(ePercentage).toBeGreaterThan(30)
      expect(ePercentage).toBeLessThanOrEqual(45)
      expect(wrapper.vm.personality.type).toBe('偏内向型')
    })

    it('should return highI when ePercentage <= 30', async () => {
      for (let i = 0; i < 4; i++) {
        await wrapper.vm.updateAnswer({ index: i, value: 1 })
      }
      for (let i = 4; i < 20; i++) {
        await wrapper.vm.updateAnswer({ index: i, value: 5 })
      }
      const eScore = 4 * 3
      const iScore = 16 * 2
      const total = eScore + iScore
      const ePercentage = Math.round((eScore / total) * 100)
      expect(ePercentage).toBeLessThanOrEqual(30)
      expect(wrapper.vm.personality.type).toBe('内向型')
    })

    it('should return balanced when total score is 0', () => {
      expect(wrapper.vm.personality.type).toBe('平衡型')
    })
  })
})
