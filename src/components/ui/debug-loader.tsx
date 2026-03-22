import React, { useState, useEffect } from 'react';
import ButtonLoader from './button-loader';
import { Loader, Spinner, PageLoader } from './index';

// Composant de debug pour tester les loaders
const DebugLoader = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const testButtonLoader = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsLoading(false);
  };

  const testProgress = async () => {
    setProgress(0);
    for (let i = 0; i <= 100; i += 10) {
      setProgress(i);
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    setProgress(0);
  };

  return (
    <div className="p-8 space-y-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Test des Loaders</h1>
      
      {/* Test ButtonLoader */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Button Loader</h2>
        <div className="flex gap-4">
          <ButtonLoader 
            isLoading={isLoading}
            loadingText="Chargement..."
            onClick={testButtonLoader}
          >
            Tester le loader
          </ButtonLoader>
          
          <ButtonLoader 
            isLoading={isLoading}
            loadingText="Connexion..."
            className="bg-green-600 hover:bg-green-700"
            onClick={testButtonLoader}
          >
            Se connecter
          </ButtonLoader>
          
          <ButtonLoader 
            isLoading={isLoading}
            loadingText="Inscription..."
            className="bg-blue-600 hover:bg-blue-700"
            onClick={testButtonLoader}
          >
            S'inscrire
          </ButtonLoader>
        </div>
      </div>

      {/* Test Loader simple */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Loader Simple</h2>
        <div className="flex gap-4 items-center">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Tailles:</p>
            <div className="flex gap-2 items-center">
              <Loader size="sm" color="primary" />
              <span className="text-xs">sm</span>
              <Loader size="md" color="primary" />
              <span className="text-xs">md</span>
              <Loader size="lg" color="primary" />
              <span className="text-xs">lg</span>
              <Loader size="xl" color="primary" />
              <span className="text-xs">xl</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Couleurs:</p>
            <div className="flex gap-2 items-center">
              <Loader size="md" color="primary" />
              <span className="text-xs">primary</span>
              <Loader size="md" color="secondary" />
              <span className="text-xs">secondary</span>
              <Loader size="md" color="accent" />
              <span className="text-xs">accent</span>
              <Loader size="md" color="muted" />
              <span className="text-xs">muted</span>
            </div>
          </div>
        </div>
      </div>

      {/* Test Spinner */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Spinner Variants</h2>
        <div className="flex gap-4 items-center">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Default:</p>
            <Spinner size="md" variant="default" color="primary" />
          </div>
          
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Dots:</p>
            <Spinner size="md" variant="dots" color="accent" />
          </div>
          
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Pulse:</p>
            <Spinner size="md" variant="pulse" color="primary" />
          </div>
          
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Bars:</p>
            <Spinner size="md" variant="bars" color="secondary" />
          </div>
        </div>
      </div>

      {/* Test Progress */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Progress Loader</h2>
        <div className="space-y-2">
          <button 
            onClick={testProgress}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Tester la progression
          </button>
          <div className="w-full max-w-md">
            <div className="text-sm text-muted-foreground mb-2">
              Progression: {progress}%
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="font-semibold mb-2">Comment tester dans AuthSection:</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm">
          <li>Allez sur la page d'authentification (/account)</li>
          <li>Remplissez le formulaire (email + mot de passe)</li>
          <li>Cliquez sur "Se connecter" ou "S'inscrire"</li>
          <li>Le loader devrait apparaître pendant 2 secondes</li>
          <li>Le loader disparaît et la notification s'affiche</li>
        </ol>
        <p className="text-xs text-muted-foreground mt-2">
          Note: Le délai de 2 secondes est simulé pour le développement. 
          En production, enlevez les lignes `await new Promise(resolve =&gt; setTimeout(resolve, 2000));`
        </p>
      </div>
    </div>
  );
};

export default DebugLoader;
