# Setup Google Maps API

## Para usar o Google Maps na tela de Contato:

### 1. Obter API Key
1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um novo projeto ou selecione existente
3. Ative a API "Maps JavaScript API"
4. Crie uma credencial (API Key)
5. Configure restrições de domínio para segurança

### 2. Configurar no Projeto
No arquivo `screens/ContatoScreen.js`, linha 108:
```javascript
<LoadScript googleMapsApiKey="SUA_API_KEY_AQUI">
```

Substitua `"YOUR_GOOGLE_MAPS_API_KEY"` pela sua chave real.

### 3. Variáveis de Ambiente (Recomendado)
Crie arquivo `.env` na raiz:
```
GOOGLE_MAPS_API_KEY=sua_chave_aqui
```

E use no código:
```javascript
<LoadScript googleMapsApiKey={process.env.GOOGLE_MAPS_API_KEY}>
```

### 4. Coordenadas
Atualmente configurado para Xerém/RJ:
- Latitude: -22.6094
- Longitude: -43.2844

Ajuste as coordenadas no arquivo se necessário.

## Funcionalidades Implementadas

### Tela Contato:
- ✅ Formulário com validação
- ✅ Animação no botão Enviar
- ✅ Google Maps integrado
- ✅ Links para telefone, email, Instagram
- ✅ Responsividade completa

### Footer:
- ✅ Logo reutilizável
- ✅ Links de navegação
- ✅ Informações de contato
- ✅ Copyright © 2025
- ✅ Cores #0587F0 para destaques
- ✅ Integrado em todas as telas