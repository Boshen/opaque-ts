import cloudflare from '@cloudflare/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
    extends: [cloudflare],
    jsPlugins: ['eslint-plugin-security'],
    env: cloudflare.env,
    ignorePatterns: [
        ...cloudflare.ignorePatterns,
        'coverage/**',
        'dist/**',
        'lib/**',
        'rollup.config.js'
    ],
    // Types are checked by `tsc -b`, with the TypeScript version of this project.
    options: {
        typeAware: true,
        typeCheck: false,
        // Some comments in `src` disable ESLint rules that are not enabled here. Removing them
        // would change the published files.
        reportUnusedDisableDirectives: 'off'
    },
    rules: {
        // Style only.
        'typescript/array-type': 'off',
        'unicorn/no-typeof-undefined': 'off',
        'unicorn/numeric-separators-style': 'off',

        // `Serializable` checks its inputs with `instanceof Uint8Array`.
        '@nkzw/no-instanceof': 'off',

        // Parsers set the `start` and `end` offsets before every field, including the first one.
        'eslint/no-useless-assignment': 'off',

        // Suite and OPRF IDs are plain strings in the public `Config` type, so narrowing needs an assertion.
        'typescript/no-unsafe-type-assertion': 'off',

        // Rules this project already enforced that are not in the preset.
        'eslint/no-unused-vars': [
            'error',
            {
                args: 'all',
                argsIgnorePattern: '^_',
                caughtErrors: 'all',
                varsIgnorePattern: '^_'
            }
        ],
        'eslint/no-useless-constructor': 'error',
        'security/detect-bidi-characters': 'warn',
        'security/detect-buffer-noassert': 'warn',
        'security/detect-child-process': 'warn',
        'security/detect-disable-mustache-escape': 'warn',
        'security/detect-eval-with-expression': 'warn',
        'security/detect-new-buffer': 'warn',
        'security/detect-no-csrf-before-method-override': 'warn',
        'security/detect-non-literal-fs-filename': 'warn',
        'security/detect-non-literal-regexp': 'warn',
        'security/detect-non-literal-require': 'warn',
        'security/detect-object-injection': 'warn',
        'security/detect-possible-timing-attacks': 'warn',
        'security/detect-pseudoRandomBytes': 'warn',
        'security/detect-unsafe-regex': 'warn',
        'typescript/await-thenable': 'error',
        'typescript/ban-ts-comment': ['error', { minimumDescriptionLength: 10 }],
        'typescript/consistent-type-exports': 'error',
        'typescript/no-base-to-string': 'error',
        'typescript/no-confusing-void-expression': 'error',
        'typescript/no-dynamic-delete': 'error',
        'typescript/no-extraneous-class': 'error',
        'typescript/no-implied-eval': 'error',
        'typescript/no-invalid-void-type': 'error',
        'typescript/no-meaningless-void-operator': 'error',
        'typescript/no-mixed-enums': 'error',
        'typescript/no-namespace': 'warn',
        'typescript/no-redundant-type-constituents': 'error',
        'typescript/no-this-alias': 'error',
        'typescript/no-unnecessary-boolean-literal-compare': 'error',
        'typescript/no-unnecessary-condition': 'error',
        'typescript/no-unnecessary-template-expression': 'error',
        'typescript/no-unnecessary-type-arguments': 'error',
        'typescript/no-unsafe-enum-comparison': 'error',
        'typescript/prefer-includes': 'error',
        'typescript/prefer-literal-enum-member': 'error',
        'typescript/prefer-promise-reject-errors': 'error',
        'typescript/prefer-reduce-type-parameter': 'error',
        'typescript/prefer-return-this-type': 'error',
        'typescript/require-await': 'error',
        'typescript/restrict-plus-operands': [
            'error',
            {
                allowAny: false,
                allowBoolean: false,
                allowNullish: false,
                allowNumberAndString: false,
                allowRegExp: false
            }
        ],
        'typescript/unified-signatures': 'error',
        'vitest/expect-expect': 'error',
        'vitest/no-alias-methods': 'error',
        'vitest/no-commented-out-tests': 'error',
        'vitest/no-conditional-expect': 'error',
        'vitest/no-disabled-tests': 'warn',
        'vitest/no-focused-tests': 'error',
        'vitest/no-identical-title': 'error',
        'vitest/no-interpolation-in-snapshots': 'error',
        'vitest/no-mocks-import': 'error',
        'vitest/no-standalone-expect': 'error',
        'vitest/no-test-prefixes': 'error',
        'vitest/valid-describe-callback': 'error',
        'vitest/valid-expect': 'error',
        'vitest/valid-expect-in-promise': 'error',
        'vitest/valid-title': 'error'
    },
    overrides: [
        {
            // The preset relaxes these in tests, but this project already enforced them there.
            files: ['test/**'],
            rules: {
                // `beforeAll` fills in these inputs, so they start as `{} as unknown as inputTest`.
                'quality/no-chained-type-assertions': 'off',
                'typescript/no-explicit-any': 'error',
                'typescript/no-non-null-assertion': 'error',
                'typescript/no-unsafe-argument': 'error',
                'typescript/no-unsafe-assignment': 'error',
                'typescript/no-unsafe-member-access': 'error',
                'typescript/only-throw-error': 'error',
                'typescript/unbound-method': 'error'
            }
        }
    ]
})
