'use client';

import { useState } from 'react';

interface Client {
  id: number;
  name: string;
  description: string;
}

interface ClientsData {
  [key: string]: Client[];
}

interface ClientsProps {
  clients?: Array<{
    id: number;
    title: string;
    review: Array<{
      id: number;
      name: string;
      description: string;
    }>;
  }>;
  reviews?: Array<{
    id: number;
    title: string;
    review: Array<{
      id: number;
      name: string;
      description: string;
    }>;
  }>;
  [key: string]: any; // Allow any props from Strapi
}

// ClientSidebar Component
const ClientSidebar = ({
  options,
  selected,
  setSelected,
}: {
  options: string[];
  selected: string;
  setSelected: (option: string) => void;
}) => {
  return (
    <div className="p-5 md:w-64 md:h-screen w-full">
      <ul>
        {options.map((option) => (
          <li
            key={option}
            className={`p-4 text-white cursor-pointer rounded-md ${
              selected === option
                ? 'shadow-md shadow-neutral-600 border-b-2 border-neutral-900'
                : 'shadow-none'
            }`}
            onClick={() => setSelected(option)}
          >
            {option}
          </li>
        ))}
      </ul>
    </div>
  );
};

// ClientCards Component
const ClientCards = ({ clients }: { clients: Client[] }) => {
  return (
    <div className="grid md:grid-cols-2 grid-cols-1 gap-6 md:p-5 p-2">
      {clients.map((client) => (
        <div
          key={client.id}
          className="bg-customBg md:px-6 px-2 py-4 md:py-10 rounded-lg shadow-lg border-b-2 border-customBg"
        >
          <h1 className="text-6xl font-bold">&ldquo;</h1>
          <p
            className="text-gray-400 text-2xl font-mono"
            dangerouslySetInnerHTML={{ __html: client.description }}
          />
          <div className="text-customRed text-3xl mt-4 font-bold">
            {client.name}
          </div>
        </div>
      ))}
    </div>
  );
};

// Main Clients Component
const Clients: React.FC<ClientsProps> = (props) => {
  const { reviews } = props;

  // Use reviews if clients is undefined
  const clientsData = reviews;

  // Transform data to match component interfaces
  const transformedClientsData: ClientsData = {};
  clientsData?.forEach((item) => {
    transformedClientsData[item.title] = item.review.map((review) => ({
      id: review.id,
      name: review.name,
      description: review.description,
    }));
  });

  const options = Object.keys(transformedClientsData);
  const [selected, setSelected] = useState(options[0] || '');

  return (
    <div className="mx-0 md:mx-20 lg:mx-40 py-40">
      <h1 className="text-6xl text-customText text-center font-bold mb-10">
        Awesome Clients
      </h1>
      <div className="flex flex-col md:flex-row">
        <ClientSidebar
          options={options}
          selected={selected}
          setSelected={setSelected}
        />
        <div className="flex-1">
          <ClientCards clients={transformedClientsData[selected] || []} />
        </div>
      </div>
    </div>
  );
};

export { Clients };
export default Clients;
