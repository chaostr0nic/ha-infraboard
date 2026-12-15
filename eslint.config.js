import ts from 'typescript-eslint';
export default [
  {files:['src/**/*.ts'],languageOptions:{parser:ts.parser},plugins:{'@typescript-eslint':ts.plugin},
    rules:{'@typescript-eslint/no-unused-vars':['error',{args:'none'}],'@typescript-eslint/no-explicit-any':'error'}},
  {files:['src/**/*.ts','tests/**/*.js'],rules:{'no-dupe-keys':'error','no-unreachable':'error','no-constant-binary-expression':'error','no-fallthrough':'error','no-unsafe-finally':'error'}}
];
