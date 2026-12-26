export class ContaApi {
  constructor(request) {
    this.request = request;
  
  }

  async depositar(token, valor) {
    return await this.request.post('/api/banking/deposits', {
      headers: { Authorization: `Bearer ${token}` },
      data: {amount: valor, description: 'Depósito de 100$ via API'}
    });
  }

  async consultar(token) {
    return await this.request.get('/api/banking/account', {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async consultarSemToken() {
    return await this.request.get('/api/banking/account');
  }

}
