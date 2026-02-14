/**
 * Load clients/branches data
 */

export interface Client {
  name: string;
  url: string;
  clientId: string;
  clientSecreet: string;
}

export function getClients(): Client[] {
  // In a real application, this would be loaded from an API or file system
  // For now, we'll use the data directly
  return [
    {
      name: "Restaurant 1",
      url: "http://localhost:3002",
      clientId: "9dd0a5ce-e6b1-4c8f-b321-3916a44d0935",
      clientSecreet: "1ca5f366ff704d8004d8d52280b657ed45bade724a40d10ca9db1acd985b39b3",
    },
    {
      name: "Restaurant 2",
      url: "http://localhost:3004",
      clientId: "b20421f2-9b21-41f3-9e64-04bb303bbc5a",
      clientSecreet: "866b205889048a43f7a021e13b754a7a4d8381607bb61720aac69b37aaaa0fe2",
    },
  ];
}
