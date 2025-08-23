# MFE Premoldados Site

Aplicação React Native com Expo configurada para web usando React Native Web.

## Tecnologias

- **React Native + Expo**: Framework principal
- **React Native Web**: Suporte para web
- **Tailwind CSS**: Estilização utilitária
- **Framer Motion**: Animações
- **React Navigation**: Navegação entre telas
- **PostCSS**: Processamento CSS

## Tema

- **Primary**: #0587F0 (Azul)
- **Secondary**: #96A0AA (Cinza)
- **Neutral**: #FFFFFF (Branco)
- **Fonte**: Sora (Google Fonts)

## Estrutura

```
├── screens/
│   ├── HomeScreen.js (agora Início)
│   ├── SobreScreen.js
│   ├── CatalogoScreen.js
│   └── ContatoScreen.js
├── components/
│   └── Navigation.js
├── App.js
├── global.css
├── tailwind.config.js
└── postcss.config.js
```

## Scripts

```bash
# Desenvolvimento
npm start          # Expo dev server
npm run web        # Web development
npm run android    # Android development
npm run ios        # iOS development

# Build
npm run build:web  # Build para produção web
```

## Instalação

```bash
cd mfe-premoldados-site
npm install --legacy-peer-deps
npm run web
```

## Recursos

- ✅ Responsividade mobile/desktop
- ✅ Navegação entre telas
- ✅ Animações com Framer Motion
- ✅ Tema personalizado
- ✅ Fonte Sora (Google Fonts)
- ✅ Tailwind CSS configurado
- ✅ Suporte completo para web