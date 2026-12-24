import { When } from '../support/bdd.js';
import { BancoQaPage } from '../pages/BancoQaPage.js';


When('acesso a plataforma banco QA', async ({ page }) => {
  const bancoQaPage = new BancoQaPage(page);
  await bancoQaPage.acessar();
});

When('deposito {int}$ na conta', async ({page}, valor)   => {
  const bancoQaPage = new BancoQaPage(page);
  await bancoQaPage.preencher(valor);  
  await bancoQaPage.adicionarSaldo();
});


