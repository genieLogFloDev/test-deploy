import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  FileText, Image, Video, Calendar, Edit, Trash2, Plus,
  Search, Filter, Eye, Download, Upload, Clock, CheckCircle,
  AlertCircle, Globe, MapPin, Camera, Palette, Type,
  Layout, Settings, RefreshCw, Copy, Move, Archive
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ContentItem {
  id: number;
  title: string;
  type: 'page' | 'blog' | 'gallery' | 'video' | 'document';
  status: 'published' | 'draft' | 'archived';
  category: string;
  author: string;
  createdAt: string;
  updatedAt: string;
  views?: number;
  size?: string;
  thumbnail?: string;
  tags: string[];
  seoTitle?: string;
  seoDescription?: string;
}

const ContentManagement = () => {
  const [content, setContent] = useState<ContentItem[]>([]);
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    setIsLoading(true);
    setTimeout(() => {
      setContent([
        {
          id: 1,
          title: 'Découverte des Baobabs',
          type: 'blog',
          status: 'published',
          category: 'Circuits',
          author: 'Jean Dupont',
          createdAt: '2024-03-15',
          updatedAt: '2024-03-20',
          views: 1250,
          tags: ['baobabs', 'morondava', 'nature'],
          seoTitle: 'Découverte de l\'Allée des Baobabs à Madagascar',
          seoDescription: 'Explorez les majestueux baobabs de Madagascar'
        },
        {
          id: 2,
          title: 'Parc National de l\'Isalo',
          type: 'page',
          status: 'published',
          category: 'Destinations',
          author: 'Marie Razaf',
          createdAt: '2024-03-10',
          updatedAt: '2024-03-18',
          views: 890,
          tags: ['isalo', 'parc', 'randonnée'],
          seoTitle: 'Parc National de l\'Isalo - Madagascar',
          seoDescription: 'Randonnée dans les canyons de l\'Isalo'
        },
        {
          id: 3,
          title: 'Vidéo - Tsingy de Bemaraha',
          type: 'video',
          status: 'draft',
          category: 'Multimédia',
          author: 'Pierre Rakoto',
          createdAt: '2024-03-20',
          updatedAt: '2024-03-20',
          size: '125 MB',
          tags: ['tsingy', 'bemaraha', 'vidéo'],
          thumbnail: '/thumbnails/tsingy-video.jpg'
        }
      ]);
      setIsLoading(false);
    }, 1000);
  };

  const filteredContent = content.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = selectedType === 'all' || item.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getTypeBadge = (type: string) => {
    const colors = {
      page: 'bg-blue-100 text-blue-800',
      blog: 'bg-green-100 text-green-800',
      gallery: 'bg-purple-100 text-purple-800',
      video: 'bg-red-100 text-red-800',
      document: 'bg-yellow-100 text-yellow-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const getStatusBadge = (status: string) => {
    const colors = {
      published: 'bg-green-100 text-green-800',
      draft: 'bg-yellow-100 text-yellow-800',
      archived: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      page: FileText,
      blog: FileText,
      gallery: Image,
      video: Video,
      document: FileText
    };
    return icons[type] || FileText;
  };

  const handleCreateContent = (contentType: string) => {
    const newItem: ContentItem = {
      id: content.length + 1,
      title: `Nouveau ${contentType}`,
      type: contentType as any,
      status: 'draft',
      category: 'Non catégorisé',
      author: 'Admin',
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      tags: []
    };

    setContent([newItem, ...content]);
    setShowCreateModal(false);
  };

  const handleDeleteContent = (contentId: number) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce contenu ?')) {
      setContent(content.filter(item => item.id !== contentId));
    }
  };

  const handleToggleStatus = (contentId: number) => {
    setContent(content.map(item => 
      item.id === contentId 
        ? { ...item, status: item.status === 'published' ? 'draft' : 'published' }
        : item
    ));
  };

  const contentTypes = [
    { type: 'page', label: 'Page', icon: Layout, description: 'Pages statiques du site' },
    { type: 'blog', label: 'Article', icon: FileText, description: 'Articles de blog' },
    { type: 'gallery', label: 'Galerie', icon: Image, description: 'Galerie d\'images' },
    { type: 'video', label: 'Vidéo', icon: Video, description: 'Vidéos et multimédia' },
    { type: 'document', label: 'Document', icon: FileText, description: 'Documents PDF' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestion de Contenu</h2>
          <p className="text-gray-600">Gérez tout le contenu du site web</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Créer du contenu
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total</p>
                <p className="text-2xl font-bold">{content.length}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pages</p>
                <p className="text-2xl font-bold">{content.filter(c => c.type === 'page').length}</p>
              </div>
              <Layout className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Articles</p>
                <p className="text-2xl font-bold">{content.filter(c => c.type === 'blog').length}</p>
              </div>
              <FileText className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Médias</p>
                <p className="text-2xl font-bold">{content.filter(c => c.type === 'video' || c.type === 'gallery').length}</p>
              </div>
              <Video className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Publiés</p>
                <p className="text-2xl font-bold">{content.filter(c => c.status === 'published').length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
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
                  placeholder="Rechercher du contenu..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3 py-2 border rounded-lg"
            >
              <option value="all">Tous les types</option>
              <option value="page">Pages</option>
              <option value="blog">Articles</option>
              <option value="gallery">Galeries</option>
              <option value="video">Vidéos</option>
              <option value="document">Documents</option>
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border rounded-lg"
            >
              <option value="all">Tous les statuts</option>
              <option value="published">Publié</option>
              <option value="draft">Brouillon</option>
              <option value="archived">Archivé</option>
            </select>
            <Button variant="outline" className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4" />
              Actualiser
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Content List */}
      <Card>
        <CardHeader>
          <CardTitle>Contenu Disponible</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-8">
              <RefreshCw className="w-6 h-6 animate-spin" />
            </div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence>
                {filteredContent.map((item, index) => {
                  const TypeIcon = getTypeIcon(item.type);
                  
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.1 }}
                      className="border rounded-lg p-4 hover:bg-gray-50"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                            {item.thumbnail ? (
                              <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover rounded-lg" />
                            ) : (
                              <TypeIcon className="w-6 h-6 text-gray-600" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-medium">{item.title}</h3>
                              <Badge className={getTypeBadge(item.type)}>
                                {item.type === 'page' ? 'Page' :
                                 item.type === 'blog' ? 'Article' :
                                 item.type === 'gallery' ? 'Galerie' :
                                 item.type === 'video' ? 'Vidéo' : 'Document'}
                              </Badge>
                              <Badge className={getStatusBadge(item.status)}>
                                {item.status === 'published' ? 'Publié' :
                                 item.status === 'draft' ? 'Brouillon' : 'Archivé'}
                              </Badge>
                            </div>
                            <div className="text-gray-600 mb-2">{item.category}</div>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <span>Auteur: {item.author}</span>
                              <span>Créé: {item.createdAt}</span>
                              {item.views && <span>{item.views} vues</span>}
                              {item.size && <span>{item.size}</span>}
                            </div>
                            {item.tags.length > 0 && (
                              <div className="flex items-center gap-2 mt-2">
                                {item.tags.map((tag, tagIndex) => (
                                  <Badge key={tagIndex} variant="outline" className="text-xs">
                                    #{tag}
                                  </Badge>
                                ))}
                              </div>
                            )}
                            {item.seoTitle && (
                              <div className="mt-2 p-2 bg-gray-50 rounded text-sm">
                                <div className="font-medium text-gray-700">SEO:</div>
                                <div className="text-gray-600">Title: {item.seoTitle}</div>
                                {item.seoDescription && <div className="text-gray-600">Desc: {item.seoDescription}</div>}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-3 h-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleToggleStatus(item.id)}
                          >
                            {item.status === 'published' ? <Archive className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDeleteContent(item.id)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create Content Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Créer du Contenu</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {contentTypes.map((contentType, index) => {
                  const Icon = contentType.icon;
                  return (
                    <motion.div
                      key={contentType.type}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50"
                      onClick={() => handleCreateContent(contentType.type)}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-blue-600" />
                        </div>
                        <h3 className="font-medium">{contentType.label}</h3>
                      </div>
                      <p className="text-sm text-gray-600">{contentType.description}</p>
                    </motion.div>
                  );
                })}
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <Button variant="outline" onClick={() => setShowCreateModal(false)}>
                  Annuler
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ContentManagement;
