import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface ProjectCodeViewerProps {
  isOpen: boolean;
  onClose: () => void;
}

const ProjectCodeViewer: React.FC<ProjectCodeViewerProps> = ({
  isOpen,
  onClose
}) => {
  const [activeFile, setActiveFile] = useState('App.tsx');
  
  const projectFiles = {
    'App.tsx': `import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;`,
    'components/ProductList.tsx': `import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

const ProductList: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 模拟API调用
    setTimeout(() => {
      setProducts([
        { id: 1, name: 'iPhone 15', price: 999, image: '/images/iphone.jpg', description: '最新款iPhone' },
        { id: 2, name: 'MacBook Pro', price: 1999, image: '/images/macbook.jpg', description: '专业级笔记本' },
        { id: 3, name: 'AirPods Pro', price: 249, image: '/images/airpods.jpg', description: '无线降噪耳机' }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return <div className="loading">加载中...</div>;
  }

  return (
    <div className="product-list">
      <h2>商品列表</h2>
      <div className="products-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;`,
    'components/Cart.tsx': `import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const Cart: React.FC = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: 1, name: 'iPhone 15', price: 999, quantity: 1 },
    { id: 2, name: 'AirPods Pro', price: 249, quantity: 2 }
  ]);

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      setCartItems(items => items.filter(item => item.id !== id));
    } else {
      setCartItems(items => 
        items.map(item => 
          item.id === id ? { ...item, quantity } : item
        )
      );
    }
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart">
      <h2>购物车</h2>
      {cartItems.length === 0 ? (
        <p>购物车为空</p>
      ) : (
        <>
          {cartItems.map(item => (
            <div key={item.id} className="cart-item">
              <span>{item.name}</span>
              <span>¥{item.price}</span>
              <input 
                type="number" 
                value={item.quantity}
                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
              />
              <span>¥{item.price * item.quantity}</span>
            </div>
          ))}
          <div className="cart-total">
            <strong>总计: ¥{total}</strong>
          </div>
          <button 
            onClick={() => navigate('/checkout')}
            className="checkout-btn"
          >
            去结算
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;`
  };

  const fileList = Object.keys(projectFiles);

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-xl w-full max-w-md h-5/6 flex flex-col mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 头部 */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">📁 项目代码</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
          {/* 文件列表 - 在小屏幕上显示为顶部选项卡 */}
          <div className="md:w-64 border-r bg-gray-50 p-4 md:min-h-full min-h-[150px]">
            <h3 className="font-medium mb-3">📂 src/</h3>
            <div className="space-y-1 max-h-[calc(100%-40px)] overflow-y-auto">
              {fileList.map(file => (
                <button
                  key={file}
                  onClick={() => setActiveFile(file)}
                  className={`w-full text-left p-2 rounded text-sm transition-colors ${
                    activeFile === file 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'hover:bg-gray-100'
                  }`}
                >
                  📄 {file}
                </button>
              ))}
            </div>
          </div>

          {/* 代码编辑器 */}
          <div className="flex-1 flex flex-col min-h-0">
            <div className="p-3 border-b bg-gray-50">
              <span className="text-sm font-medium">{activeFile}</span>
            </div>
            <div className="flex-1 p-2 overflow-auto">
              <pre className="text-xs bg-gray-900 text-green-400 p-3 rounded overflow-auto h-full">
                <code>{projectFiles[activeFile as keyof typeof projectFiles]}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* 底部操作栏 */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-4 border-t bg-gray-50 gap-2">
          <div className="text-sm text-gray-600 text-center sm:text-left">
            💡 这里显示的是您的React电商项目代码
          </div>
          <div className="flex space-x-2">
            <button className="px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-sm">
              🔍 代码分析
            </button>
            <button className="px-3 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors text-sm">
              🚀 运行测试
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectCodeViewer;