
import React from 'react';

interface CardProps {
  id: number;
  name: string;
  description: string;
}

interface CardGridProps {
  clients: CardProps[];
}

const Card = ({ id, name, description }: CardProps) => {
  return (
    <div className="bg-customBg md:px-6 px-2 py-4 md:py-10 rounded-lg shadow-lg border-b-2 border-customBg">
      {/* <Icon icon='ri:double-quotes-l' className='text-5xl text-customText' /> */}
      <h1 className="text-6xl font-bold">&ldquo;</h1>
      <p className="text-gray-400 text-2xl font-mono" dangerouslySetInnerHTML={{ __html: description }} />
      <div className="text-customRed text-3xl mt-4 font-bold">{name}</div>
    </div>
  );
};

const ClientCards = ({ clients }: CardGridProps) => {
  return (
    <div className="grid md:grid-cols-2 grid-cols-1 gap-6 md:p-5 p-2">
      {clients.map((client) => (
        <Card key={client.id} id={client.id} name={client.name} description={client.description} />
      ))}
    </div>
  );
};

export default ClientCards;
