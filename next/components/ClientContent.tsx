'use client'
import { useState } from 'react';
import ClientSidebar from './Templates/Client/ClientSidebar';
import ClientCards from './Templates/Client/ClientCards';

interface Client {
  id: number;
  name: string;
  description: string;
}

interface ClientsData {
  [key: string]: Client[];
}

interface ClientContentProps {
  clients: ClientsData;
}

const ClientContent = ({ clients }: ClientContentProps) => {
  const options = Object.keys(clients);
  const [selected, setSelected] = useState(options[0]);

  return (
    <div className="mx-0 md:mx-20 lg:mx-40">
      <h1 className="text-6xl text-customText text-center font-bold mb-10">Awesome Clients</h1>
      <div className="flex flex-col md:flex-row">
        <ClientSidebar options={options} selected={selected} setSelected={setSelected} />
        <div className="flex-1">
          <ClientCards clients={clients[selected]} />
        </div>
      </div>
    </div>
  );
};

export default ClientContent;
