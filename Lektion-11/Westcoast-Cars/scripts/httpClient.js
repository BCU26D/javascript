export default class HttpClient {
  baseUrl = 'http://localhost:3000'; //http://localhost:3000/vehicles

  constructor(resource) {
    this.baseUrl += `/${resource}`;
  }

  async listAllVehicles() {
    return await this.fetchData(this.baseUrl);
  }

  async findVehicle(id) {
    return await this.fetchData(`${this.baseUrl}/${id}`);
  }

  async addMessage(data) {
    return await this.save(this.baseUrl, data);
  }

  async save(url, data) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        return await response.json();
      } else {
        throw new Error(response.statusText);
      }
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async fetchData(url) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      throw new Error(error);
    }
  }
}
