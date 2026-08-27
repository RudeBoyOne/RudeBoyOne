# Stack: React + TypeScript + Tailwind CSS + Bootstrap Icons + shadcn/ui

## 1. Criar projeto

```bash
npm create vite@latest meu-app -- --template react-ts
cd meu-app
npm install
```

## 2. Instalar Tailwind CSS v4

```bash
npm install tailwindcss @tailwindcss/vite
```

`vite.config.ts`:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

`src/index.css`:

```css
@import "tailwindcss";
```

Garantir import em `src/main.tsx`:

```tsx
import './index.css'
```

## 3. Configurar paths no TypeScript

`tsconfig.json` (ou `tsconfig.app.json`):

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

## 4. Instalar e inicializar shadcn/ui

```bash
npx shadcn@latest init
```

Parâmetros esperados pelo CLI: style (default/new-york), base color, CSS variables = yes.

Gera: `components.json`, `src/components/ui/`.

Adicionar componentes:

```bash
npx shadcn@latest add button card dialog input
```

Import:

```tsx
import { Button } from "@/components/ui/button"
```

## 5. Instalar Bootstrap Icons

```bash
npm install bootstrap-icons
```

Import global em `src/main.tsx`:

```tsx
import 'bootstrap-icons/font/bootstrap-icons.css'
```

Uso direto:

```tsx
<i className="bi bi-house-door text-xl text-blue-600"></i>
```

Wrapper opcional:

```tsx
// src/components/Icon.tsx
type IconProps = {
  name: string
  className?: string
}

export function Icon({ name, className = "" }: IconProps) {
  return <i className={`bi bi-${name} ${className}`} aria-hidden="true"></i>
}
```

Uso:

```tsx
<Icon name="gear" className="text-lg text-gray-600" />
```

## 6. Instalar utilitário `cn()`

```bash
npm install clsx tailwind-merge
```

`src/lib/utils.ts`:

```ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

## 7. Estrutura de pastas

```
meu-app/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   └── Icon.tsx
│   ├── lib/
│   │   └── utils.ts
│   ├── index.css
│   ├── main.tsx
│   └── App.tsx
├── components.json
├── tsconfig.json
├── vite.config.ts
└── package.json
```

## 8. Exemplo de componente

```tsx
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Icon } from "@/components/Icon"

export function ExemploCard() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Icon name="stars" className="text-yellow-500" />
          Bem-vindo
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <p className="text-sm text-muted-foreground">
          Exemplo combinando Tailwind, shadcn/ui e Bootstrap Icons.
        </p>
        <Button className="gap-2">
          <Icon name="check-circle" />
          Confirmar
        </Button>
      </CardContent>
    </Card>
  )
}
```

## 9. Sequência completa de comandos

```bash
npm create vite@latest meu-app -- --template react-ts
cd meu-app
npm install tailwindcss @tailwindcss/vite
npx shadcn@latest init
npx shadcn@latest add button card dialog input
npm install bootstrap-icons
npm install clsx tailwind-merge
npm run dev
```
