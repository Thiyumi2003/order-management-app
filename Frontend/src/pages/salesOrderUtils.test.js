import { buildSelectedClient } from './salesOrderUtils';

describe('buildSelectedClient', () => {
  it('uses the order client details when they are present', () => {
    const order = {
      clientId: 7,
      client: {
        clientName: 'Acme Ltd',
        address1: '1 Main St',
        address2: '',
        address3: '',
        suburb: 'Sydney',
        state: 'NSW',
        postCode: '2000',
      },
    };

    expect(buildSelectedClient(order, [])).toEqual({
      clientId: 7,
      clientName: 'Acme Ltd',
      address1: '1 Main St',
      address2: '',
      address3: '',
      suburb: 'Sydney',
      state: 'NSW',
      postCode: '2000',
    });
  });

  it('falls back to the clients list when the order has no nested client object', () => {
    const order = {
      clientId: 3,
      client: null,
    };
    const clients = [{ clientId: 3, clientName: 'Globex', address1: '2 River Rd' }];

    expect(buildSelectedClient(order, clients)).toEqual({
      clientId: 3,
      clientName: 'Globex',
      address1: '2 River Rd',
      address2: '',
      address3: '',
      suburb: '',
      state: '',
      postCode: '',
    });
  });

  it('returns a minimal object when no client data is available', () => {
    const order = { clientId: 99, client: null };

    expect(buildSelectedClient(order, [])).toEqual({
      clientId: 99,
      clientName: '',
      address1: '',
      address2: '',
      address3: '',
      suburb: '',
      state: '',
      postCode: '',
    });
  });
});
