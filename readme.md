# 🤖 WhatsApp Live Bot 

Este projeto é um script automatizado em **Node.js** que integra a API do YouTube com o WhatsApp. Ele monitora um canal específico e, ao detectar uma transmissão ao vivo ou agendada, envia automaticamente um alerta com o link para os grupos de coordenação e membros.

---

## 🚀 Funcionalidades

* **Busca Automática:** Consulta o status do YouTube via API oficial.
* **Integração WhatsApp:** Usa o `whatsapp-web.js` para gerenciar envios via interface web.
* **Filtro por Grupos:** Envia mensagens apenas para uma lista pré-definida de grupos.
* **Persistência:** Mantém a sessão do WhatsApp ativa (LocalAuth) para evitar ler o QR Code a cada execução.

---

## 🛠️ Tecnologias

* **Node.js** (Ambiente de execução)
* **whatsapp-web.js** (Automação do WhatsApp)
* **googleapis** (Comunicação com YouTube Data API v3)
* **dotenv** (Gerenciamento de variáveis de ambiente)
* **qrcode-terminal** (Exibição do QR Code no console)

---

## 📋 Pré-requisitos

1.  **Node.js** instalado (v18+)
2.  **API Key** do Google Cloud Console (com YouTube Data API v3 ativada)
3.  **ID do Canal** Obtem ID no youtube studio

---

## 🔧 Configuração e Instalação

1. **Clone o repositório e acesse a pasta:**
   ```bash
   git clone <url-do-seu-repositorio>
   cd BOT_WhatsTube