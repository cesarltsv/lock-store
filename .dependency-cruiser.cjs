/**
 * Regras de arquitetura verificadas no CI (ADR 0002).
 * Contextos: identity, catalog, inventory, ordering. Shared Kernel: shared.
 */
const contexts = '(identity|catalog|inventory|ordering)';

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'domain-is-pure',
      comment: 'Domain depends on Domain and Shared/domain only.',
      severity: 'error',
      from: { path: '^src/([^/]+)/domain/' },
      to: {
        pathNot: ['^src/$1/domain/', '^src/shared/domain/'],
        dependencyTypesNot: ['core'],
      },
    },
    {
      name: 'application-depends-on-domain-only',
      comment:
        'UseCases depends only from domain and application; the infrastructure arrive by dependency injection',
      severity: 'error',
      from: { path: '^src/([^/]+)/application/' },
      to: {
        pathNot: [
          '^src/$1/(domain|application)/',
          '^src/shared/(domain|application)/',
        ],
        dependencyTypesNot: ['core'],
      },
    },
    {
      name: 'no-cross-context-imports',
      comment:
        'Um bounded context não importa código de outro; integração por portas e eventos.',
      severity: 'error',
      from: { path: `^src/${contexts}/` },
      to: { path: `^src/${contexts}/`, pathNot: '^src/$1/' },
    },
    {
      name: 'shared-is-context-agnostic',
      comment: 'O Shared Kernel should not know about bounded context.',
      severity: 'error',
      from: { path: '^src/shared/' },
      to: { path: `^src/${contexts}/` },
    },
    {
      name: 'no-test-code-in-production',
      comment: 'Production code do not import test code',
      severity: 'error',
      from: { pathNot: '\\.(spec|int-spec|e2e-spec)\\.ts$' },
      to: { path: '\\.(spec|int-spec|e2e-spec)\\.ts$' },
    },
    {
      name: 'no-circular',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsConfig: { fileName: 'tsconfig.json' },
    tsPreCompilationDeps: true,
  },
};
