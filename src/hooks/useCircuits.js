import { useState, useEffect } from 'react';
import api from '../services/api';

export function useCircuits() {
  const [circuits, setCircuits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCircuits = async () => {
    try {
      setError(null);
      setLoading(true);
      const data = await api.getCircuits();
      setCircuits(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch circuits');
    } finally {
      setLoading(false);
    }
  };

  const getCircuit = async (id) => {
    try {
      setError(null);
      const data = await api.getCircuit(id);
      return { success: true, circuit: data };
    } catch (err) {
      const errorMessage = err.message || 'Failed to fetch circuit';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const createCircuit = async (circuitData) => {
    try {
      setError(null);
      const data = await api.createCircuit(circuitData);
      setCircuits(prev => [...prev, data.circuit]);
      return { success: true, circuit: data.circuit };
    } catch (err) {
      const errorMessage = err.message || 'Failed to create circuit';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const updateCircuit = async (id, circuitData) => {
    try {
      setError(null);
      await api.updateCircuit(id, circuitData);
      setCircuits(prev => 
        prev.map(circuit => 
          circuit.id === id ? { ...circuit, ...circuitData } : circuit
        )
      );
      return { success: true };
    } catch (err) {
      const errorMessage = err.message || 'Failed to update circuit';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const deleteCircuit = async (id) => {
    try {
      setError(null);
      await api.deleteCircuit(id);
      setCircuits(prev => prev.filter(circuit => circuit.id !== id));
      return { success: true };
    } catch (err) {
      const errorMessage = err.message || 'Failed to delete circuit';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  useEffect(() => {
    fetchCircuits();
  }, []);

  return {
    circuits,
    loading,
    error,
    fetchCircuits,
    getCircuit,
    createCircuit,
    updateCircuit,
    deleteCircuit,
    refreshCircuits: fetchCircuits,
  };
}
