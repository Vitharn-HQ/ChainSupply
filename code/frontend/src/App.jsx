import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, Truck, Package, MapPin, CheckCircle, AlertCircle, Search, Barcode } from 'lucide-react'

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const products = [
    {
      id: 'BC-001',
      name: 'Organic Apples',
      origin: 'Washington Farm, USA',
      currentLocation: 'Distribution Center, NY',
      status: 'in-transit',
      temperature: '4°C',
      timestamp: '2024-01-15 14:30',
      blockchain: [
        { stage: 'Harvest', location: 'Washington Farm', time: '2024-01-15 06:00', verified: true },
        { stage: 'Processing', location: 'Packaging Facility', time: '2024-01-15 08:00', verified: true },
        { stage: 'Quality Check', location: 'QC Lab', time: '2024-01-15 10:00', verified: true },
        { stage: 'Shipping', location: 'Distribution Center', time: '2024-01-15 12:00', verified: true },
      ]
    },
    {
      id: 'BC-002',
      name: 'Premium Beef',
      origin: 'Texas Ranch, USA',
      currentLocation: 'Retail Store, CA',
      status: 'delivered',
      temperature: '-2°C',
      timestamp: '2024-01-15 16:45',
      blockchain: [
        { stage: 'Slaughter', location: 'Texas Ranch', time: '2024-01-14 05:00', verified: true },
        { stage: 'Processing', location: 'Meat Processing', time: '2024-01-14 07:00', verified: true },
        { stage: 'Cold Storage', location: 'Warehouse', time: '2024-01-14 09:00', verified: true },
        { stage: 'Retail', location: 'Retail Store', time: '2024-01-15 14:00', verified: true },
      ]
    },
    {
      id: 'BC-003',
      name: 'Fresh Salmon',
      origin: 'Norwegian Coast',
      currentLocation: 'Airport, Norway',
      status: 'in-transit',
      temperature: '0°C',
      timestamp: '2024-01-15 18:20',
      blockchain: [
        { stage: 'Catch', location: 'Norwegian Coast', time: '2024-01-15 04:00', verified: true },
        { stage: 'Processing', location: 'Fish Processing', time: '2024-01-15 06:00', verified: true },
        { stage: 'Freezing', location: 'Cold Storage', time: '2024-01-15 08:00', verified: true },
        { stage: 'Export', location: 'Airport', time: '2024-01-15 16:00', verified: true },
      ]
    },
  ]

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.id.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent mb-4"
          >
            ChainSupply
          </motion.h1>
          <p className="text-gray-400 text-lg">Blockchain-Based Food Traceability System</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Search className="w-5 h-5 text-emerald-400" />
                Product Search
              </h2>
              
              <div className="relative mb-6">
                <input
                  type="text"
                  placeholder="Search by name or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-emerald-400 transition-all"
                />
                <Search className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
              </div>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {filteredProducts.map((product) => (
                  <motion.button
                    key={product.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedProduct(product)}
                    className={`w-full p-4 rounded-xl border transition-all text-left ${
                      selectedProduct?.id === product.id
                        ? 'bg-emerald-500/20 border-emerald-400'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Barcode className="w-5 h-5 text-emerald-400" />
                      <div className="flex-1">
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-gray-400">{product.id}</div>
                      </div>
                      <div className={`w-3 h-3 rounded-full ${
                        product.status === 'delivered' ? 'bg-green-400' : 'bg-yellow-400'
                      }`} />
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2"
          >
            <AnimatePresence mode="wait">
              {selectedProduct ? (
                <motion.div
                  key={selectedProduct.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold">{selectedProduct.name}</h2>
                      <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                        selectedProduct.status === 'delivered' 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {selectedProduct.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      <div className="bg-white/5 rounded-xl p-4">
                        <div className="text-sm text-gray-400 mb-1">Product ID</div>
                        <div className="font-semibold">{selectedProduct.id}</div>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4">
                        <div className="text-sm text-gray-400 mb-1">Temperature</div>
                        <div className="font-semibold text-cyan-400">{selectedProduct.temperature}</div>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4">
                        <div className="text-sm text-gray-400 mb-1">Origin</div>
                        <div className="font-semibold text-sm">{selectedProduct.origin}</div>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4">
                        <div className="text-sm text-gray-400 mb-1">Last Update</div>
                        <div className="font-semibold text-sm">{selectedProduct.timestamp}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-4 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                      <CheckCircle className="w-6 h-6 text-emerald-400" />
                      <div>
                        <div className="font-medium text-emerald-400">Blockchain Verified</div>
                        <div className="text-sm text-gray-400">All supply chain events are cryptographically verified</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
                    <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                      <Link className="w-5 h-5 text-emerald-400" />
                      Supply Chain Journey
                    </h3>

                    <div className="relative">
                      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-400 to-cyan-400" />
                      
                      <div className="space-y-6">
                        {selectedProduct.blockchain.map((event, index) => (
                          <motion.div
                            key={index}
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="relative pl-16"
                          >
                            <div className={`absolute left-4 w-5 h-5 rounded-full border-4 ${
                              event.verified ? 'bg-emerald-400 border-slate-900' : 'bg-yellow-400 border-slate-900'
                            }`} />
                            
                            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-semibold">{event.stage}</span>
                                {event.verified && (
                                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                                )}
                              </div>
                              <div className="flex items-center gap-2 text-sm text-gray-400 mb-1">
                                <MapPin className="w-4 h-4" />
                                {event.location}
                              </div>
                              <div className="text-sm text-gray-500">{event.time}</div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white/5 backdrop-blur-xl rounded-2xl p-12 border border-white/10 shadow-2xl text-center"
                >
                  <Package className="w-24 h-24 mx-auto mb-6 text-gray-600 opacity-30" />
                  <h3 className="text-xl font-semibold mb-2">Select a Product</h3>
                  <p className="text-gray-400">Choose a product from the list to view its blockchain traceability</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-emerald-400">{products.length}</div>
            <div className="text-gray-400 text-sm">Products Tracked</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-teal-400">100%</div>
            <div className="text-gray-400 text-sm">Blockchain Verified</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-cyan-400">0</div>
            <div className="text-gray-400 text-sm">Alerts</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-green-400">24/7</div>
            <div className="text-gray-400 text-sm">Real-time Monitoring</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
