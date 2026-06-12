# Cucumber + TypeScript Configuration Solutions

## Problem: "Cannot use import statement outside a module" Error

This error occurs when TypeScript files with ES6 imports are not properly compiled/loaded before Node.js attempts to execute them in Cucumber.

## Available Solutions

### Solution 1: ts-node Configuration with Node.js Experimental Loader (Recommended)

**Current active configuration**

Run:
```bash
npm run test:bdd
```

**Configuration:**
- `package.json`: `"type": "module"`
- `tsconfig.json`: `"module": "ESNext"`
- Custom ts-node configuration with ESM enabled
- Uses `node --loader ts-node/esm` for better TypeScript compilation

### Solution 2: Compile-First Approach (Most reliable)

Run:
```bash
npm run test:bdd:compiled
```

**How it works:**
1. Compiles TypeScript to JavaScript using `tsc`
2. Runs Cucumber against compiled files in `./dist` folder
3. Bypasses ts-node completely

**Manual steps:**
```bash
npm run build
npx cucumber-js --require ./dist/steps/**/*.js --require ./dist/pages/**/*.js Challenge1A/features/**/*.feature
```

### Solution 3: Traditional CommonJS Setup

Run:
```bash
npm run test:bdd:traditional
```

**Configuration:**
- `package.json`: No `"type": "module"` field
- `tsconfig.json`: `"module": "commonjs"`
- Uses `ts-node/register` with CommonJS

## Testing Commands

```bash
# Solution 1: ESM with experimental loader (current default)
npm run test:bdd

# Solution 2: Compile-first approach
npm run test:bdd:compiled

# Solution 3: If needed, create traditional script
# npm run test:bdd:traditional

# Available commands:
npm run build                    # Compile TypeScript
npm run test:bdd:compiled       # Compile + test compiled JS
npm run test:bdd                # ESM loader approach
npm run test:bdd:report         # Generate reports
```

## Troubleshooting

### If Solution 1 fails:
Try Solution 2 (compile-first approach) as it's most reliable.

### If Solution 2 fails:
1. Check compilation: `npm run build`
2. Verify output files in `./dist` folder
3. Ensure Cucumber can find compiled files

### Common Issues:
1. **Missing dependencies**: `npm install`
2. **Wrong paths in tsconfig.json**: Check `include` array
3. **TypeScript compilation errors**: Run `npm run build` to check
4. **Node version compatibility**: Ensure Node 16+ for ES modules

## File Structure Expected:

```
Challenge1A/
├── dist/                    # Compiled JavaScript (for Solution 2)
├── Challenge1A/
│   ├── steps/
│   │   └── authorizationSteps.ts
│   ├── pages/
│   │   └── LoginPage.ts
│   └── features/
│       └── authentication/
│           └── user_login.feature
├── package.json
├── tsconfig.json
└── USER_FLOW.md
```

## Recommendation:

Start with **Solution 1** (`npm run test:bdd`). If that fails, use **Solution 2** (`npm run test:bdd:compiled`) as it's the most reliable approach.