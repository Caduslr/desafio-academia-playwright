export class BancoQaPage {
  constructor(page) {
    this.page = page;
    this.abrirMenu = page.getByRole('button', { name: 'Abrir menu' });
    this.botaoAbaQa = page.getByRole('button', { name: 'Banco QA' });
    this.botaoAdicionarSaldo = page.getByRole('button', { name: 'Adicionar saldo' });
    this.campoValor = page.getByLabel('Valor do depósito');
    
  }


  async acessar() {
    await this.abrirMenu.click();
    await this.botaoAbaQa.click();
  }



  async adicionarSaldo() {
    await this.botaoAdicionarSaldo.click();
  }

   async preencher(Valor) {
    await this.campoValor.fill(String(Valor))
   }  
}