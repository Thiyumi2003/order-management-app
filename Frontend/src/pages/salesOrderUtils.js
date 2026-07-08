export const buildSelectedClient = (order, clients = []) => {
  if (!order) {
    return null;
  }

  const clientFromOrder = order.client;
  const matchedClient = clients.find((client) => client.clientId === order.clientId);

  const fallbackClient = clientFromOrder || matchedClient || null;

  if (!fallbackClient) {
    return {
      clientId: order.clientId,
      clientName: '',
      address1: '',
      address2: '',
      address3: '',
      suburb: '',
      state: '',
      postCode: '',
    };
  }

  return {
    clientId: order.clientId ?? fallbackClient.clientId,
    clientName: fallbackClient.clientName || '',
    address1: fallbackClient.address1 || '',
    address2: fallbackClient.address2 || '',
    address3: fallbackClient.address3 || '',
    suburb: fallbackClient.suburb || '',
    state: fallbackClient.state || '',
    postCode: fallbackClient.postCode || '',
  };
};
