# CadastroBase + QRLeitura
> Sistema completo de cadastro e autenticação por QR Code · PWA instalável

---

## 🚀 Colocar online no GitHub Pages — Passo a passo

### Pré-requisitos
- Conta gratuita no [GitHub](https://github.com) (5 minutos para criar)
- Nenhum outro programa necessário — tudo pelo navegador

---

### PASSO 1 — Criar repositório no GitHub

1. Acesse **github.com** e faça login
2. Clique em **"New"** (botão verde) ou acesse github.com/new
3. Preencha:
   - **Repository name:** `cadastrobase` (ou o nome que quiser)
   - **Visibility:** ✅ **Public** (obrigatório para GitHub Pages grátis)
   - Deixe tudo mais desmarcado
4. Clique em **"Create repository"**

---

### PASSO 2 — Fazer upload dos arquivos

Na tela do repositório recém-criado:

1. Clique em **"uploading an existing file"** (link no centro da tela)
2. **Arraste todos estes arquivos** de uma vez para a área de upload:
   ```
   📄 index.html
   📄 banco.html
   📄 leitor.html
   📄 sw.js
   📄 manifest.json
   📁 icons/
       icon-192.png
       icon-512.png
   ```
3. No campo **"Commit changes"** escreva: `Primeiro upload`
4. Clique em **"Commit changes"** (botão verde)

---

### PASSO 3 — Ativar o GitHub Pages

1. No repositório, clique em **"Settings"** (aba no topo)
2. No menu lateral esquerdo, clique em **"Pages"**
3. Em **"Source"**, selecione:
   - Branch: **main**
   - Folder: **/ (root)**
4. Clique em **"Save"**
5. Aguarde ~2 minutos e recarregue a página

✅ Seu site estará em:
```
https://SEU-USUARIO.github.io/cadastrobase/
```

---

### PASSO 4 — Acessar e instalar

Abra a URL no celular e siga as instruções de instalação da página inicial.

---

## 🔗 Como os dois sistemas se comunicam

```
┌─────────────────────────────────────────────────┐
│              MESMO NAVEGADOR / DOMÍNIO           │
│                                                  │
│   banco.html          leitor.html                │
│  ┌──────────┐        ┌──────────┐               │
│  │ Cadastra │        │ Escaneia │               │
│  │ Pessoas  │        │ QR Code  │               │
│  │ Empresas │        │          │               │
│  │ Vínculos │        │ Autentica│               │
│  │ QR Codes │        │ na hora  │               │
│  └────┬─────┘        └────┬─────┘               │
│       │                   │                      │
│       └──── localStorage ─┘                     │
│         chave: "cadastrobase_v2"                │
│                                                  │
└─────────────────────────────────────────────────┘
```

### Por que funciona?
- Ambos os arquivos estão no **mesmo domínio** (github.io/cadastrobase)
- O `localStorage` é compartilhado por domínio — todos os arquivos do mesmo site enxergam os mesmos dados
- Não precisa de servidor, banco de dados ou API
- Funciona **offline** após o primeiro acesso (Service Worker faz cache)

### Fluxo de dados
```
1. CadastroBase salva dados:
   localStorage.setItem("cadastrobase_v2", JSON.stringify({pessoas, empresas, vinculos}))

2. QRLeitura lê os dados:
   JSON.parse(localStorage.getItem("cadastrobase_v2"))

3. Qualquer mudança em banco.html aparece instantaneamente em leitor.html
   (mesmo navegador, mesmo dispositivo)
```

---

## 📱 Usar em dois celulares diferentes

O localStorage é **local** — não sincroniza entre dispositivos diferentes automaticamente.

### Opção A — Mesmo celular (recomendado)
Abra `banco.html` e `leitor.html` no mesmo celular, mesmo navegador. Funciona perfeitamente.

### Opção B — Dois dispositivos com sincronização
Para usar o banco em um tablet/computador e o leitor em outro celular:

**Solução simples:** Exporte e importe os dados manualmente.

No CadastroBase (banco.html), adicione este botão temporário no console do navegador:
```javascript
// EXPORTAR (rodar no banco.html)
const dados = localStorage.getItem('cadastrobase_v2');
const a = document.createElement('a');
a.href = 'data:application/json,' + encodeURIComponent(dados);
a.download = 'backup.json';
a.click();
```

```javascript
// IMPORTAR (rodar no leitor.html do outro dispositivo)
const input = document.createElement('input');
input.type = 'file';
input.accept = '.json';
input.onchange = e => {
  const reader = new FileReader();
  reader.onload = ev => {
    localStorage.setItem('cadastrobase_v2', ev.target.result);
    alert('Dados importados! Recarregue a página.');
  };
  reader.readAsText(e.target.files[0]);
};
input.click();
```

### Opção C — Sincronização automática (avançado)
Use o [Firebase Realtime Database](https://firebase.google.com) gratuito para sincronizar entre dispositivos. Fale se quiser esse upgrade.

---

## 📁 Estrutura de arquivos

```
cadastrobase/                 ← repositório GitHub
├── index.html                ← Página inicial (links para os dois apps)
├── banco.html                ← CadastroBase (cadastro + QR Codes)
├── leitor.html               ← QRLeitura (câmera + autenticação)
├── sw.js                     ← Service Worker (funciona offline)
├── manifest.json             ← Configuração PWA (ícone, nome, cor)
├── icons/
│   ├── icon-192.png          ← Ícone do app (tela inicial)
│   └── icon-512.png          ← Ícone do app (splash screen)
└── README.md                 ← Este arquivo
```

---

## 🔄 Atualizar os arquivos depois

Para atualizar qualquer arquivo após o primeiro upload:

1. Acesse seu repositório no GitHub
2. Clique no arquivo que quer atualizar (ex: `banco.html`)
3. Clique no ícone de lápis ✏️ (Edit)
4. Cole o novo conteúdo
5. Clique em **"Commit changes"**
6. O site atualiza em ~1 minuto

---

## ✅ Checklist final

- [ ] Repositório criado como **Public**
- [ ] Todos os arquivos enviados
- [ ] GitHub Pages ativado em Settings → Pages
- [ ] URL funcionando: `https://SEU-USUARIO.github.io/cadastrobase/`
- [ ] Testado no celular
- [ ] App instalado na tela inicial

---

**Dúvidas?** Volte aqui e pergunte!
