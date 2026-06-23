export class MovementStrategy {
  get name() {
    throw new Error('Implement name getter');
  }

  // eslint-disable-next-line no-unused-vars
  update(planet, time, center) {
    throw new Error('Implement update method');
  }

  getConfigFields() {
    return [];
  }

  getDefaultParams() {
    const fields = this.getConfigFields();
    const params = {};
    for (const field of fields) {
      params[field.key] = field.default;
    }
    return params;
  }
}
