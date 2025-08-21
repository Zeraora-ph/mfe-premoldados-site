# Organização de Assets

## Estrutura de Pastas

```
assets/
├── images/
│   ├── logo/
│   │   ├── logo.png          # Logo principal (512x512px)
│   │   ├── logo-small.png    # Logo pequeno (64x64px)
│   │   └── favicon.png       # Favicon (32x32px)
│   └── produtos/
│       ├── lajes/
│       │   ├── laje-01.jpg
│       │   └── laje-02.jpg
│       ├── vigas/
│       │   ├── viga-01.jpg
│       │   └── viga-02.jpg
│       └── pilares/
│           ├── pilar-01.jpg
│           └── pilar-02.jpg
├── icon.png              # Ícone do app (1024x1024px)
├── splash.png            # Splash screen (1242x2436px)
├── adaptive-icon.png     # Android adaptive icon (1024x1024px)
└── favicon.png           # Web favicon (32x32px)
```

## Especificações de Imagens

### Logo
- **Formato**: PNG com transparência
- **Tamanhos**: 512x512px (principal), 64x64px (pequeno)
- **Design**: Cubo geométrico azul #0587F0 com detalhes brancos

### Produtos
- **Formato**: JPG ou PNG
- **Tamanho**: 800x600px (4:3 ratio)
- **Qualidade**: Alta resolução para web
- **Organização**: Por categoria de produto

### Ícones do App
- **icon.png**: 1024x1024px (ícone principal)
- **splash.png**: 1242x2436px (tela de carregamento)
- **adaptive-icon.png**: 1024x1024px (Android)
- **favicon.png**: 32x32px (web)

## Como Usar no Código

```javascript
// Importar imagens
import logo from '../assets/images/logo/logo.png';
import produto1 from '../assets/images/produtos/lajes/laje-01.jpg';

// Usar no componente
<Image source={logo} style={{ width: 100, height: 100 }} />
```