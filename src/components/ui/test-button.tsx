import React, { useState } from 'react';
import ButtonLoader from './button-loader';

// Composant de test simple pour vérifier que le loader fonctionne
const TestButton = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    setIsLoading(true);
    console.log('Loader started');
    await new Promise(resolve => setTimeout(resolve, 3000));
    console.log('Loader stopped');
    setIsLoading(false);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Test du ButtonLoader</h1>
      
      <div className="space-y-4">
        <ButtonLoader 
          isLoading={isLoading}
          loadingText="Chargement..."
          onClick={handleClick}
          className="w-full"
        >
          Cliquer pour tester
        </ButtonLoader>
        
        <p className="text-sm text-gray-600">
          État actuel: {isLoading ? 'Chargement...' : 'Prêt'}
        </p>
      </div>
    </div>
  );
};

export default TestButton;
