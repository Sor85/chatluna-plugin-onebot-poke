import unyaml from '@cordisjs/unyaml/vite'
import { defineConfig } from 'vitest/config'

export default defineConfig({
    // 宿主 ui-client、ui-schema-form 以源码导出并导入 locales/*.yml；表格测试依赖其中的真实文案。
    plugins: [unyaml()],
    test: {
        include: ['tests/**/*.test.{ts,tsx}'],
        testTimeout: 15000
    }
})
