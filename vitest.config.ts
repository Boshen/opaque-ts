import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        // `npm test` compiles the project first, so the tests cover the published JavaScript.
        dir: './lib/test',
        globals: true,
        reporters: ['verbose']
    }
})
