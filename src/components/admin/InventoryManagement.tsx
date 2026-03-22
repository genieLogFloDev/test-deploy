import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Package, Truck, AlertCircle, CheckCircle, Clock, Search,
  Filter, RefreshCw, Edit, Trash2, Plus, Eye, Download,
  BarChart3, TrendingUp, TrendingDown, Archive, Box,
  ShoppingCart, Warehouse, PackageOpen, AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface InventoryItem {
  id: number;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  minStock: number;
  maxStock: number;
  unit: string;
  unitPrice: number;
  supplier: string;
  location: string;
  status: 'in_stock' | 'low_stock' | 'out_of_stock' | 'discontinued';
  lastUpdated: string;
  description?: string;
}

interface StockMovement {
  id: number;
  itemId: number;
  itemName: string;
  type: 'in' | 'out';
  quantity: number;
  reason: string;
  date: string;
  operator: string;
  reference?: string;
}

const InventoryManagement = () => {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [movements, setMovements] = useState<StockMovement[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showMovementModal, setShowMovementModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchInventory();
    fetchMovements();
  }, []);

  const fetchInventory = async () => {
    setIsLoading(true);
    setTimeout(() => {
      setInventory([
        {
          id: 1,
          name: 'Bouteilles d\'eau 1.5L',
          sku: 'EAU-001',
          category: 'Boissons',
          quantity: 150,
          minStock: 50,
          maxStock: 500,
          unit: 'unités',
          unitPrice: 1.50,
          supplier: 'Eau Pure Madagascar',
          location: 'Entrepôt A - Zone 1',
          status: 'in_stock',
          lastUpdated: '2024-03-20',
          description: 'Eau minérale en bouteilles de 1.5L'
        },
        {
          id: 2,
          name: 'Kits de premiers secours',
          sku: 'MED-001',
          category: 'Médical',
          quantity: 15,
          minStock: 20,
          maxStock: 100,
          unit: 'kits',
          unitPrice: 25.00,
          supplier: 'Medical Supplies Ltd',
          location: 'Entrepôt B - Zone 2',
          status: 'low_stock',
          lastUpdated: '2024-03-19',
          description: 'Kits complets de premiers secours pour les circuits'
        },
        {
          id: 3,
          name: 'Cartes routières Madagascar',
          sku: 'MAP-001',
          category: 'Documentation',
          quantity: 0,
          minStock: 10,
          maxStock: 100,
          unit: 'unités',
          unitPrice: 8.00,
          supplier: 'Carto Madagascar',
          location: 'Entrepôt A - Zone 3',
          status: 'out_of_stock',
          lastUpdated: '2024-03-18',
          description: 'Cartes routières détaillées de Madagascar'
        }
      ]);
      setIsLoading(false);
    }, 1000);
  };

  const fetchMovements = async () => {
    setTimeout(() => {
      setMovements([
        {
          id: 1,
          itemId: 1,
          itemName: 'Bouteilles d\'eau 1.5L',
          type: 'in',
          quantity: 50,
          reason: 'Réapprovisionnement mensuel',
          date: '2024-03-20',
          operator: 'Jean Dupont',
          reference: 'PO-2024-045'
        },
        {
          id: 2,
          itemId: 2,
          itemName: 'Kits de premiers secours',
          type: 'out',
          quantity: 5,
          reason: 'Utilisation circuit Tsingy',
          date: '2024-03-19',
          operator: 'Marie Razaf',
          reference: 'CIR-003'
        },
        {
          id: 3,
          itemId: 3,
          itemName: 'Cartes routières Madagascar',
          type: 'out',
          quantity: 10,
          reason: 'Distribution aux guides',
          date: '2024-03-18',
          operator: 'Pierre Rakoto',
          reference: 'GUIDE-012'
        }
      ]);
    }, 1200);
  };

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const colors = {
      in_stock: 'bg-green-100 text-green-800',
      low_stock: 'bg-yellow-100 text-yellow-800',
      out_of_stock: 'bg-red-100 text-red-800',
      discontinued: 'bg-gray-100 text-gray-800'
    };
    const labels = {
      in_stock: 'En stock',
      low_stock: 'Stock faible',
      out_of_stock: 'Rupture',
      discontinued: 'Discontinué'
    };
    return { color: colors[status] || 'bg-gray-100 text-gray-800', label: labels[status] || status };
  };

  const getStatusIcon = (status: string) => {
    const icons = {
      in_stock: CheckCircle,
      low_stock: AlertCircle,
      out_of_stock: AlertTriangle,
      discontinued: Archive
    };
    return icons[status] || Package;
  };

  const handleStockMovement = (itemId: number, type: 'in' | 'out', quantity: number, reason: string) => {
    const item = inventory.find(i => i.id === itemId);
    if (!item) return;

    const newQuantity = type === 'in' ? item.quantity + quantity : item.quantity - quantity;
    
    setInventory(inventory.map(i => 
      i.id === itemId 
        ? { 
            ...i, 
            quantity: newQuantity,
            status: newQuantity === 0 ? 'out_of_stock' : 
                   newQuantity <= i.minStock ? 'low_stock' : 'in_stock',
            lastUpdated: new Date().toISOString().split('T')[0]
          }
        : i
    ));

    const newMovement: StockMovement = {
      id: movements.length + 1,
      itemId,
      itemName: item.name,
      type,
      quantity,
      reason,
      date: new Date().toISOString().split('T')[0],
      operator: 'Admin'
    };

    setMovements([newMovement, ...movements]);
  };

  const categories = ['Boissons', 'Médical', 'Documentation', 'Équipement', 'Nourriture', 'Transport'];

  const totalValue = inventory.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  const lowStockItems = inventory.filter(item => item.status === 'low_stock').length;
  const outOfStockItems = inventory.filter(item => item.status === 'out_of_stock').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestion des Stocks</h2>
          <p className="text-gray-600">Suivez et gérez votre inventaire</p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={() => setShowMovementModal(true)} variant="outline" className="flex items-center gap-2">
            <Truck className="w-4 h-4" />
            Mouvement
          </Button>
          <Button onClick={() => setShowAddModal(true)} className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Ajouter article
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total articles</p>
                <p className="text-2xl font-bold">{inventory.length}</p>
              </div>
              <Package className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Valeur totale</p>
                <p className="text-2xl font-bold">€{totalValue.toFixed(2)}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Stock faible</p>
                <p className="text-2xl font-bold text-yellow-600">{lowStockItems}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Rupture</p>
                <p className="text-2xl font-bold text-red-600">{outOfStockItems}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Mouvements</p>
                <p className="text-2xl font-bold">{movements.length}</p>
              </div>
              <Truck className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Rechercher un article..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border rounded-lg"
            >
              <option value="all">Toutes les catégories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border rounded-lg"
            >
              <option value="all">Tous les statuts</option>
              <option value="in_stock">En stock</option>
              <option value="low_stock">Stock faible</option>
              <option value="out_of_stock">Rupture</option>
              <option value="discontinued">Discontinué</option>
            </select>
            <Button variant="outline" className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4" />
              Actualiser
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Inventory Table */}
      <Card>
        <CardHeader>
          <CardTitle>Inventaire</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-8">
              <RefreshCw className="w-6 h-6 animate-spin" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2">Article</th>
                    <th className="text-left p-2">SKU</th>
                    <th className="text-left p-2">Catégorie</th>
                    <th className="text-left p-2">Quantité</th>
                    <th className="text-left p-2">Statut</th>
                    <th className="text-left p-2">Prix unitaire</th>
                    <th className="text-left p-2">Valeur totale</th>
                    <th className="text-left p-2">Fournisseur</th>
                    <th className="text-left p-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {filteredInventory.map((item, index) => {
                      const StatusIcon = getStatusIcon(item.status);
                      const statusInfo = getStatusBadge(item.status);
                      const totalValue = item.quantity * item.unitPrice;
                      
                      return (
                        <motion.tr
                          key={item.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ delay: index * 0.05 }}
                          className="border-b hover:bg-gray-50"
                        >
                          <td className="p-2">
                            <div className="flex items-center gap-2">
                              <StatusIcon className={`w-4 h-4 ${
                                item.status === 'in_stock' ? 'text-green-500' :
                                item.status === 'low_stock' ? 'text-yellow-500' :
                                item.status === 'out_of_stock' ? 'text-red-500' : 'text-gray-500'
                              }`} />
                              <div>
                                <div className="font-medium">{item.name}</div>
                                <div className="text-sm text-gray-500">{item.location}</div>
                              </div>
                            </div>
                          </td>
                          <td className="p-2">
                            <span className="font-mono text-sm">{item.sku}</span>
                          </td>
                          <td className="p-2">
                            <Badge variant="outline">{item.category}</Badge>
                          </td>
                          <td className="p-2">
                            <div className="text-center">
                              <div className="font-medium">{item.quantity} {item.unit}</div>
                              <div className="text-xs text-gray-500">
                                Min: {item.minStock} | Max: {item.maxStock}
                              </div>
                            </div>
                          </td>
                          <td className="p-2">
                            <Badge className={statusInfo.color}>
                              {statusInfo.label}
                            </Badge>
                          </td>
                          <td className="p-2">€{item.unitPrice.toFixed(2)}</td>
                          <td className="p-2 font-medium">€{totalValue.toFixed(2)}</td>
                          <td className="p-2 text-sm">{item.supplier}</td>
                          <td className="p-2">
                            <div className="flex items-center gap-2">
                              <Button size="sm" variant="outline">
                                <Eye className="w-3 h-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Edit className="w-3 h-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Truck className="w-3 h-3" />
                              </Button>
                            </div>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Movements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5" />
              Mouvements Récents
            </div>
            <Button variant="outline" size="sm">
              Voir tout
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <AnimatePresence>
              {movements.slice(0, 5).map((movement, index) => (
                <motion.div
                  key={movement.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      movement.type === 'in' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {movement.type === 'in' ? (
                        <PackageOpen className="w-4 h-4 text-green-600" />
                      ) : (
                        <Package className="w-4 h-4 text-red-600" />
                      )}
                    </div>
                    <div>
                      <div className="font-medium">{movement.itemName}</div>
                      <div className="text-sm text-gray-500">{movement.reason}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-medium ${
                      movement.type === 'in' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {movement.type === 'in' ? '+' : '-'}{movement.quantity}
                    </div>
                    <div className="text-sm text-gray-500">{movement.date}</div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </CardContent>
      </Card>

      {/* Stock Movement Modal */}
      {showMovementModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Mouvement de Stock</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <select className="w-full p-2 border rounded-lg">
                  <option value="">Sélectionner un article</option>
                  {inventory.map(item => (
                    <option key={item.id} value={item.id}>
                      {item.name} ({item.quantity} {item.unit} disponibles)
                    </option>
                  ))}
                </select>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">
                    <PackageOpen className="w-4 h-4 mr-1" />
                    Entrée
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Package className="w-4 h-4 mr-1" />
                    Sortie
                  </Button>
                </div>
                <Input type="number" placeholder="Quantité" />
                <Input placeholder="Motif du mouvement" />
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowMovementModal(false)}>
                    Annuler
                  </Button>
                  <Button onClick={() => setShowMovementModal(false)}>
                    Valider
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default InventoryManagement;
