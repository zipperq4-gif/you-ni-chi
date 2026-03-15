import React, { useState, useEffect, useMemo } from 'react'; 
 import {  
   Search, MapPin, Flame, Zap, Navigation, ChevronRight, LayoutGrid, User, Heart, Store,  
   Wind, Coffee, Sparkles, PartyPopper, CircleEllipsis, Activity, Filter,  
   UtensilsCrossed, HandHelping, Wallet, Trophy, Info, Dices, Star,  
   Clock, ArrowRightLeft, Box, MessageSquarePlus, Truck, Send, ChevronLeft, Bike, BatteryCharging, 
   Award, CreditCard, Settings, Bell, Tag, LocateFixed, Route, Target, X, ChefHat, Users, ChevronDown,
   Plus, Minus, ShoppingCart, ArrowRight, Phone, Home 
 } from 'lucide-react'; 
  
 const testStoreDetailData = {
   isMobile: false,
   name: "老王麻辣烫",
   img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&h=450&fit=crop",
   score: 4.8,
   desc: "一食堂背后的传奇，汤底熬制12小时。",
   dishes: [
     { name: "经典麻辣烫", price: "¥18" },
     { name: "牛肉麻辣烫", price: "¥25" },
     { name: "蔬菜麻辣烫", price: "¥15" }
   ]
 };
 
 const TestStoreDetail = () => {
   const [cart, setCart] = useState({});
   const [showDeliveryPopup, setShowDeliveryPopup] = useState(false);
   const [deliveryStage, setDeliveryStage] = useState(0);
   const [selectedAddress] = useState("湖畔宿舍 5栋 512");
 
   const store = testStoreDetailData;
   const isMobile = !!store.isMobile;
   const canBuy = !isMobile;
 
   const totalPrice = useMemo(() => {
     return Object.entries(cart).reduce((sum, [name, qty]) => {
       const dish = store.dishes.find(d => d.name === name);
       const unit = dish ? Number(String(dish.price).replace('¥', '')) : 0;
       return sum + (Number.isFinite(unit) ? unit * qty : 0);
     }, 0);
   }, [cart, store.dishes]);
 
   const relayFee = totalPrice > 0 ? 4 : 0;
   const finalTotal = totalPrice + relayFee;
 
   const addToCart = (dishName) => {
     setCart(prev => ({
       ...prev,
       [dishName]: (prev[dishName] || 0) + 1
     }));
   };
 
   const removeFromCart = (dishName) => {
     setCart(prev => {
       const qty = (prev[dishName] || 0) - 1;
       if (qty <= 0) {
         const { [dishName]: _, ...rest } = prev;
         return rest;
       }
       return { ...prev, [dishName]: qty };
     });
   };
 
   const handlePayAndRelay = () => {
     setShowDeliveryPopup(false);
     setDeliveryStage(1);
     setTimeout(() => {
       setDeliveryStage(2);
     }, 8000);
   };
 
   const exitTest = () => {
     if (typeof window === 'undefined') return;
     const url = new URL(window.location.href);
     url.searchParams.delete('test');
     window.location.href = url.toString();
   };
 
   return (
     <div className="min-h-screen bg-[#F8F9FA] font-sans">
       <div className="fixed inset-0 bg-[#F8F9FA] z-[180] overflow-y-auto animate-in fade-in duration-300">
         <div className="relative h-64 sm:h-80">
           <img src={store.img} className="w-full h-full object-cover border-b-4 border-black" alt={store.name} />
           <button onClick={exitTest} className="absolute top-6 left-6 bg-white border-3 border-black p-3 rounded-2xl shadow-[4px_4px_0px_#000000] z-20">
             <ChevronLeft size={24} />
           </button>
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
           <div className="absolute bottom-6 left-8 text-white">
             <div className="flex items-center gap-2 mb-2">
               <span className="bg-[#FFD600] text-black px-3 py-1 rounded-lg text-xs font-black italic">Score {store.score}</span>
               {isMobile && <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-black">流动商铺</span>}
             </div>
             <h2 className="text-5xl font-black italic tracking-tighter">{store.name}</h2>
           </div>
         </div>
 
         {deliveryStage > 0 && (
           <div className="sticky top-0 z-[190] bg-black/90 text-white py-3 px-5 flex items-center gap-4 backdrop-blur-lg border-b border-white/10">
             <div className="w-10 h-10 rounded-full bg-[#FFD600] flex items-center justify-center text-black font-black text-xl shadow-lg animate-pulse">
               {deliveryStage === 1 ? <Truck size={24} /> : <HandHelping size={24} />}
             </div>
             <div>
               <div className="font-black text-base">
                 Stage {deliveryStage}: {deliveryStage === 1 ? "校外配送中" : "校友接力中"}
               </div>
               <div className="text-sm opacity-90">
                 {deliveryStage === 1 ? "骑手正在前往校园接力点..." : "校友 [张同学] 已取餐，正在上楼..."}
               </div>
             </div>
           </div>
         )}
 
         <div className="p-6 max-w-4xl mx-auto -mt-8 relative z-10 pb-32">
           <div className="bg-white border-4 border-black rounded-[40px] p-8 shadow-[12px_12px_0px_#000000] space-y-6 mb-8">
             <div className="flex items-start justify-between">
               <div className="space-y-1">
                 <div className="text-[10px] font-black text-gray-400 uppercase">Description</div>
                 <p className="font-bold text-gray-600 text-lg leading-relaxed">{store.desc}</p>
               </div>
               <button className="bg-black text-white p-4 rounded-2xl shadow-[4px_4px_0px_#FFD600]">
                 <Heart size={20} />
               </button>
             </div>
 
             {canBuy ? (
               <div className="space-y-6">
                 <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">可购买菜单</div>
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                   {store.dishes.map((dish) => {
                     const qty = cart[dish.name] || 0;
                     return (
                       <div key={dish.name} className="bg-white border-3 border-black rounded-2xl overflow-hidden shadow-[6px_6px_0px_#000000] flex flex-col">
                         <div className="h-36 bg-gray-200 relative">
                           <img src={store.img} alt={dish.name} className="w-full h-full object-cover" />
                           {qty > 0 && (
                             <div className="absolute top-2 right-2 bg-[#FF453A] text-white text-xs font-black px-2.5 py-1 rounded-full min-w-[28px] text-center shadow-[2px_2px_0_#000]">
                               {qty}
                             </div>
                           )}
                         </div>
                         <div className="p-4 flex flex-col flex-1">
                           <div className="font-black text-base mb-1.5">{dish.name}</div>
                           <div className="text-[#FF6B00] font-black text-lg mb-3">{dish.price}</div>
 
                           <div className="flex items-center justify-between mt-auto">
                             {qty > 0 ? (
                               <>
                                 <button onClick={() => removeFromCart(dish.name)} className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center font-black text-xl hover:bg-gray-300">
                                   -
                                 </button>
                                 <span className="font-black text-lg">{qty}</span>
                                 <button onClick={() => addToCart(dish.name)} className="w-9 h-9 bg-black text-white rounded-full flex items-center justify-center font-black text-xl hover:bg-gray-800">
                                   +
                                 </button>
                               </>
                             ) : (
                               <button onClick={() => addToCart(dish.name)} className="w-full bg-black text-white py-2.5 rounded-xl font-black hover:bg-gray-800 transition-colors">
                                 加入购物车
                               </button>
                             )}
                           </div>
                         </div>
                       </div>
                     );
                   })}
                 </div>
               </div>
             ) : (
               <div className="bg-yellow-50 border-3 border-black rounded-2xl p-6 text-center font-black italic">
                 流动商铺暂不支持在线点餐，请直接到摊位购买
               </div>
             )}
           </div>
         </div>
 
         {canBuy && (
           <div className="fixed bottom-0 left-0 right-0 bg-white border-t-4 border-black z-[185] shadow-[0_-8px_16px_rgba(0,0,0,0.1)]">
             <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
               <div className="flex items-center gap-6">
                 <button className="text-gray-600 hover:text-black transition-colors">
                   <MapPin size={28} />
                 </button>
                 <button className="text-gray-600 hover:text-black transition-colors">
                   <Route size={28} />
                 </button>
               </div>
 
               <div className="text-center">
                 <div className="text-xs text-gray-500 font-black uppercase">合计</div>
                 <div className="text-2xl font-black text-[#FF6B00]">¥{finalTotal.toFixed(2)}</div>
               </div>
 
               <button
                 onClick={() => setShowDeliveryPopup(true)}
                 disabled={totalPrice <= 0}
                 className={`px-8 py-4 rounded-2xl font-black text-lg shadow-[6px_6px_0_#000] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all ${
                   totalPrice > 0 ? 'bg-[#FF453A] text-white border-3 border-black' : 'bg-gray-300 text-gray-600 border-3 border-gray-400 cursor-not-allowed'
                 }`}
               >
                 送进宿舍
               </button>
             </div>
           </div>
         )}
       </div>
 
       {showDeliveryPopup && canBuy && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
          <div className="bg-white border-4 border-black rounded-[40px] w-full max-w-md p-8 animate-in zoom-in-95 duration-300">
             <div className="flex justify-between items-center mb-8">
               <h2 className="text-3xl font-black italic tracking-tight">我要送进宿舍</h2>
               <button onClick={() => setShowDeliveryPopup(false)} className="bg-black text-white p-3 rounded-full">
                 <X size={20} />
               </button>
             </div>
 
             <div className="space-y-6">
               <div className="bg-gray-50 p-5 rounded-2xl border-3 border-black/30 space-y-4">
                 <div className="flex justify-between text-lg font-black">
                   <span>商品小计</span>
                   <span>¥{totalPrice.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between text-lg font-black">
                   <span>校园接力费</span>
                   <span>¥{relayFee.toFixed(2)}</span>
                 </div>
                 <div className="border-t-2 border-black/30 pt-4 flex justify-between text-xl font-black text-[#FF6B00]">
                   <span>合计</span>
                   <span>¥{finalTotal.toFixed(2)}</span>
                 </div>
               </div>
 
               <div className="space-y-2">
                 <div className="text-sm font-black uppercase text-gray-500">配送地址</div>
                 <div className="bg-gray-100 border-3 border-black rounded-xl p-4 font-black flex justify-between items-center">
                   <span>{selectedAddress}</span>
                   <ChevronRight size={20} />
                 </div>
               </div>
 
               <button
                 onClick={handlePayAndRelay}
                 className="w-full bg-black text-white border-4 border-black py-5 rounded-2xl shadow-[8px_8px_0_#FFD600] font-black text-xl hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
               >
                 支付并启动接力
               </button>
             </div>
           </div>
         </div>
       )}
     </div>
   );
 };
 
 const App = () => { 
   const isTestStoreDetail = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('test') === 'store-detail';
   if (isTestStoreDetail) return <TestStoreDetail />;

   const [activeTab, setActiveTab] = useState('home'); 
   const [isBlindBoxOpen, setIsBlindBoxOpen] = useState(false); 
   const [blindBoxResult, setBlindBoxResult] = useState(null); 
   const [isRolling, setIsRolling] = useState(false); 
   const [viewingStore, setViewingStore] = useState(null); 
   const [showFullRank, setShowFullRank] = useState(false); 
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMessagesOpen, setIsMessagesOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [messagesTab, setMessagesTab] = useState('系统');
  const [isPioneerOpen, setIsPioneerOpen] = useState(false);
  const [isRelayRulesOpen, setIsRelayRulesOpen] = useState(false);
   const [isPriceLimitOn, setIsPriceLimitOn] = useState(false); 
   const [maxPrice, setMaxPrice] = useState(30); 
   const [bbMood, setBbMood] = useState('随缘'); 
   const [bbTastes, setBbTastes] = useState([]); 
  const [isBlindBoxAdvancedOpen, setIsBlindBoxAdvancedOpen] = useState(false);

   const [activeAction, setActiveAction] = useState(null); 
   const [orderStatus, setOrderStatus] = useState(null); 
   const [lastOrderStoreId, setLastOrderStoreId] = useState(null);
   const [showRatingModal, setShowRatingModal] = useState(false);
   const [ratingStars, setRatingStars] = useState(5);
   const [ratingText, setRatingText] = useState('');
   const [cart, setCart] = useState({}); 
   const [deliveryAddress, setDeliveryAddress] = useState(''); 
    
   const [selectedCategory, setSelectedCategory] = useState('全部'); 
   const [subCategory, setSubCategory] = useState('全部'); 
   const [isFoodFilterOpen, setIsFoodFilterOpen] = useState(false);
   const [filterMaxDist, setFilterMaxDist] = useState(1500);
   const [filterMaxPrice, setFilterMaxPrice] = useState(40);
   const [filterMinScore, setFilterMinScore] = useState(4.5);

   // 互助页状态
   const [isPostHelpOpen, setIsPostHelpOpen] = useState(false);
   const [showHelpPostedToast, setShowHelpPostedToast] = useState(false);
   const [lastPostedHelpId, setLastPostedHelpId] = useState(null);
  const [isAcceptHelpOpen, setIsAcceptHelpOpen] = useState(false);
  const [activeHelpId, setActiveHelpId] = useState(null);
  const [helpModalMode, setHelpModalMode] = useState('accept');
   const [myLocation, setMyLocation] = useState(''); 
   const [myDestination, setMyDestination] = useState(''); 
   const [isMatching, setIsMatching] = useState(false); 
   const [searchRadius, setSearchRadius] = useState(500); 
  const [meOverlay, setMeOverlay] = useState(null);
  
   const categories = [ 
     { name: "热门爆款", sub: ["全部", "排队王", "高性价比", "人气推荐"] }, 
     { name: "小众私藏", sub: ["全部", "隐藏菜单", "氛围感", "深夜食堂"] }, 
     { name: "地方特色", sub: ["全部", "川湘菜", "粤式早茶", "广西风味", "西北面食"] }, 
     { name: "聚餐推荐", sub: ["全部", "4-6人", "8-10人", "包间可选", "圆桌氛围"] } 
   ]; 
  
  const [storeList, setStoreList] = useState([ 
     {  
       id: 1, name: "老王麻辣烫", score: 4.8, price: "20",  
       img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop", 
       desc: "一食堂背后的传奇，汤底熬制12小时。", 
       category: "热门爆款", subCategory: "人气推荐", 
       location: "一食堂二楼14号窗口", 
      dist: 260,
      isMobile: false,
      scoreCount: 268,
       hotValue: 1000, 
       tags: ["全校最辣", "汤底浓郁"], 
       commentTags: ["出餐快", "性价比高", "环境好"],
       menu: [
         { id: "lw-1", name: "单人招牌麻辣烫", price: 18.0, desc: "自选配菜 + 秘制汤底，辣度可选。", img: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=240&h=240&fit=crop" },
         { id: "lw-2", name: "肥牛加量", price: 8.0, desc: "肥牛卷加量，汤底更香更满足。", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=240&h=240&fit=crop" },
         { id: "lw-3", name: "特制牛筋丸", price: 5.0, desc: "弹牙多汁，搭配麻辣汤底绝配。", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=240&h=240&fit=crop" },
         { id: "lw-4", name: "冰粉", price: 4.0, desc: "解辣神器，清爽不腻。", img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=240&h=240&fit=crop" }
       ] 
     }, 
     {  
       id: 2, name: "阿强大面筋", score: 4.9, price: "10",  
       img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop", 
       desc: "西门夜宵之王，酱汁绝活。", 
       category: "热门爆款", subCategory: "排队王", 
       location: "南科大5门马路对面", 
      dist: 980,
      isMobile: true,
      scoreCount: 143,
       hotValue: 955, 
       tags: ["深夜必吃", "酱汁绝活"], 
       commentTags: ["味道正", "分量很大", "阿姨人好"],
       menu: [
         { id: "aq-1", name: "爆汁大面筋", price: 5.0, desc: "外焦里嫩，酱香拉满。", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=240&h=240&fit=crop" },
         { id: "aq-2", name: "铁板里脊（2串）", price: 7.0, desc: "多辣也行，趁热更香。", img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=240&h=240&fit=crop" },
         { id: "aq-3", name: "烤冷面", price: 10.0, desc: "鸡蛋+火腿+脆皮，夜宵王炸。", img: "https://images.unsplash.com/photo-1604908554027-1fb4b2d4e84b?w=240&h=240&fit=crop" }
       ] 
     }, 
     {  
       id: 3, name: "柳州螺蛳粉", score: 4.7, price: "18",  
       img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop", 
       desc: "正宗广西风味，臭得着迷。", 
       category: "地方特色", subCategory: "广西风味", 
       location: "学生公寓6栋商铺", 
      dist: 520,
      isMobile: false,
      scoreCount: 201,
       hotValue: 910, 
       tags: ["酸笋加倍", "闻臭识店"], 
       commentTags: ["味道正", "卫生棒", "出餐快"],
       menu: [
         { id: "lz-1", name: "经典螺蛳粉", price: 15.0, desc: "酸笋+花生+腐竹，灵魂配置。", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=240&h=240&fit=crop" },
         { id: "lz-2", name: "加料螺蛳粉", price: 18.0, desc: "加腐竹加肉，浓郁升级。", img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=240&h=240&fit=crop" },
         { id: "lz-3", name: "冰镇酸梅汤", price: 4.0, desc: "解腻解辣，冰爽到位。", img: "https://images.unsplash.com/photo-1528823872057-9c018a7f7e7a?w=240&h=240&fit=crop" }
       ] 
     } 
  ]); 
  
 const [helpRequests, setHelpRequests] = useState([ 
   { id: 1, user: "小透明", task: "急需一份一食堂麻辣烫", from: "一食堂", to: "湖畔5栋", reward: "¥5", time: "10分钟前", icon: <Truck size={20}/>, color: "#C7D2FE", dist: 200, status: 'open' }, 
   { id: 2, user: "DDL战士", task: "求借Type-C数据线", from: "一教201", to: "一教5楼自习室", reward: "可乐一瓶", time: "2分钟前", icon: <BatteryCharging size={20}/>, color: "#FFE6AB", dist: 800, status: 'open' }, 
   { id: 3, user: "科研汪", task: "资料复印代取", from: "打印室", to: "荔园2栋", reward: "¥3", time: "5分钟前", icon: <Box size={20}/>, color: "#BFDBFE", dist: 450, status: 'open' } 
 ]);

  const top20Data = useMemo(() => { 
    const sorted = [...storeList].sort((a, b) => Number(b.hotValue || 0) - Number(a.hotValue || 0)); 
    const filled = Array.from({ length: 20 }, (_, i) => { 
      const s = sorted.length ? sorted[i % sorted.length] : null; 
      const baseHot = sorted[i] ? Number(sorted[i].hotValue || 0) : (s ? Number(s.hotValue || 0) : 0); 
      const hot = Math.max(0, baseHot - (i * 35)); 
      return { 
        rank: i + 1, 
        storeId: s ? s.id : null, 
        name: s ? s.name : `美食探店 ${i + 1}`, 
        hot 
      }; 
    }); 
    return filled; 
  }, [storeList]); 
  
   const handleBlindBoxRoll = () => { 
     setIsRolling(true); 
     setBlindBoxResult(null); 
     setTimeout(() => { 
       const basePool = isPriceLimitOn
         ? storeList.filter(s => {
             const n = Number(s.price);
             return Number.isFinite(n) ? n <= maxPrice : true;
           })
         : storeList;
       const pickFrom = basePool.length ? basePool : storeList;

       const scoreStore = (s) => {
         let w = 1;
         if (bbMood === '想放纵') w += 2;
         if (bbMood === '想清爽') w += s.category === '小众私藏' ? 2 : 0;
         if (bbMood === '想来点辣') w += (s.tags || []).some(t => String(t).includes('辣')) ? 3 : 0;
         if (bbMood === '想吃家乡味') w += s.category === '地方特色' ? 3 : 0;
         if (bbMood === '想聚餐') w += s.category === '聚餐推荐' ? 3 : 0;

         if (bbTastes.includes('辣')) w += (s.tags || []).some(t => String(t).includes('辣')) ? 2 : 0;
         if (bbTastes.includes('面食')) w += String(s.name).includes('粉') || String(s.name).includes('面') ? 2 : 0;
         if (bbTastes.includes('甜')) w += (s.menu || []).some(d => String(d.name).includes('冰') || String(d.name).includes('甜') || String(d.name).includes('汤')) ? 1 : 0;
         if (bbTastes.includes('清淡')) w += (s.desc || '').includes('汤') ? 1 : 0;
         return Math.max(1, w);
       };

       const totalW = pickFrom.reduce((sum, s) => sum + scoreStore(s), 0);
       let r = Math.random() * totalW;
       let chosen = pickFrom[0];
       for (const s of pickFrom) {
         r -= scoreStore(s);
         if (r <= 0) {
           chosen = s;
           break;
         }
       }
       const randomStore = chosen;
       setBlindBoxResult(randomStore); 
       setIsRolling(false); 
     }, 2000); 
   }; 

   const bbMoodMeta = useMemo(() => {
     const hour = new Date().getHours();
     const part = hour < 11 ? '早上' : hour < 14 ? '中午' : hour < 18 ? '下午' : hour < 23 ? '晚上' : '深夜';
     const moodMap = {
       '随缘': { title: `随缘开箱 · ${part}`, hint: '交给命运，也交给胃', tone: 'bg-[#FFD600]', text: 'text-black', icon: <Dices size={18} /> },
       '想放纵': { title: `想放纵 · ${part}`, hint: '今天就别克制了', tone: 'bg-[#FF453A]', text: 'text-white', icon: <PartyPopper size={18} /> },
       '想清爽': { title: `想清爽 · ${part}`, hint: '来点轻盈，别太负担', tone: 'bg-[#34C759]', text: 'text-black', icon: <Wind size={18} /> },
       '想来点辣': { title: `想来点辣 · ${part}`, hint: '用一口辣把情绪点燃', tone: 'bg-[#FF6B00]', text: 'text-white', icon: <Flame size={18} /> },
       '想吃家乡味': { title: `想吃家乡味 · ${part}`, hint: '熟悉的味道最治愈', tone: 'bg-[#4C7DFF]', text: 'text-white', icon: <Heart size={18} /> },
       '想聚餐': { title: `想聚餐 · ${part}`, hint: '叫上同伴，快乐翻倍', tone: 'bg-[#AF52DE]', text: 'text-white', icon: <Users size={18} /> }
     };
     return moodMap[bbMood] || moodMap['随缘'];
   }, [bbMood]);
 
   useEffect(() => {
     if (!viewingStore) return;
     setCart({});
     setDeliveryAddress('');
     setActiveAction(null);
   }, [viewingStore]);
 
   useEffect(() => {
     if (orderStatus !== 'relay_stage_1') return;
     const t = setTimeout(() => setOrderStatus('relay_stage_2'), 5000);
     return () => clearTimeout(t);
   }, [orderStatus]);
 
  useEffect(() => {
    if (orderStatus !== 'relay_stage_2') return;
    const t = setTimeout(() => setOrderStatus('delivered'), 6500);
    return () => clearTimeout(t);
  }, [orderStatus]);
 
  useEffect(() => {
    if (orderStatus !== 'delivered') return;
    setShowRatingModal(true);
    setRatingStars(5);
    setRatingText('');
  }, [orderStatus]);
 
   const handleAddToCart = (item) => {
     const id = item.id || item.name;
     setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
   };
 
   const handleRemoveFromCart = (item) => {
     setCart(prev => {
       const id = item.id || item.name;
       const next = { ...prev };
       if ((next[id] || 0) > 1) next[id] -= 1;
       else delete next[id];
       return next;
     });
   };
 
   const cartTotal = useMemo(() => {
     if (!viewingStore) return 0;
     return (viewingStore.menu || []).reduce((sum, item) => {
       const id = item.id || item.name;
       const qty = Number(cart[id] || 0);
       const price = Number(item.price || 0);
       if (!Number.isFinite(qty) || !Number.isFinite(price)) return sum;
       return sum + price * qty;
     }, 0);
   }, [cart, viewingStore]);
 
   const relayFee = 2.0;
   const platformFee = 1.0;
   const orderTotal = useMemo(() => cartTotal + relayFee + platformFee, [cartTotal]);
 
   const triggerOrderFlow = () => {
     setActiveAction(null);
    setLastOrderStoreId(viewingStore ? viewingStore.id : null);
     setOrderStatus('relay_stage_1');
   };

  const openStoreById = (storeId) => {
    const s = storeList.find(x => x.id === storeId);
    if (!s) return;
    setShowFullRank(false);
    setViewingStore(s);
  };

  const SearchOverlay = () => {
    const q = searchQuery.trim().toLowerCase();
    const storeResults = q
      ? storeList.filter(s =>
          String(s.name).toLowerCase().includes(q) ||
          String(s.location).toLowerCase().includes(q) ||
          String(s.category).toLowerCase().includes(q) ||
          String(s.subCategory).toLowerCase().includes(q)
        )
      : [];
    const helpResults = q
      ? helpRequests.filter(r =>
          String(r.task).toLowerCase().includes(q) ||
          String(r.from).toLowerCase().includes(q) ||
          String(r.to).toLowerCase().includes(q)
        )
      : [];

    return (
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[550] flex items-center justify-center p-4">
        <div className="bg-white border-3 border-black rounded-[32px] w-full max-w-2xl shadow-[10px_10px_0px_#000000] overflow-hidden">
          <div className="p-5 border-b-3 border-black flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="智能搜索：店铺 / 流动摊位 / 互助需求…"
                className="w-full h-12 pl-11 pr-4 bg-white border-3 border-black rounded-2xl font-black italic outline-none"
                autoFocus
              />
            </div>
            <button onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }} className="bg-black text-white px-4 h-12 rounded-2xl font-black">
              关闭
            </button>
          </div>

          <div className="p-5 space-y-5 max-h-[70vh] overflow-y-auto no-scrollbar">
            <div className="flex flex-wrap gap-2">
              {[
                { t: '流动摊位', q: '流动' },
                { t: '麻辣烫', q: '麻辣烫' },
                { t: '螺蛳粉', q: '螺蛳粉' },
                { t: '互助代取', q: '代取' }
              ].map(s => (
                <button
                  key={s.t}
                  onClick={() => setSearchQuery(s.q)}
                  className="px-4 py-2 rounded-2xl bg-gray-50 border-2 border-black font-black text-[12px]"
                >
                  {s.t}
                </button>
              ))}
            </div>

            {!q ? (
              <div className="bg-gray-50 border-3 border-black rounded-3xl p-6 shadow-[6px_6px_0px_#000000]">
                <div className="font-black italic text-lg">智能搜索已就位</div>
                <div className="text-[12px] font-bold text-gray-600 mt-2">支持：店铺、流动摊位、位置、分类、互助需求。</div>
              </div>
            ) : (
              <>
                <div className="space-y-3">
                  <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">店铺</div>
                  {storeResults.length ? (
                    <div className="space-y-3">
                      {storeResults.slice(0, 8).map(s => (
                        <button
                          key={s.id}
                          onClick={() => { setIsSearchOpen(false); setSearchQuery(''); setViewingStore(s); }}
                          className="w-full text-left bg-white border-3 border-black rounded-3xl p-4 shadow-[6px_6px_0px_#000000]"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="font-black italic text-base truncate">{s.name}</div>
                            <div className={`text-[10px] font-black px-3 py-1 rounded-full border-2 border-black ${s.isMobile ? 'bg-[#FFD600]' : 'bg-white'}`}>
                              {s.isMobile ? '流动摊位' : '固定摊位'}
                            </div>
                          </div>
                          <div className="text-[12px] font-bold text-gray-500 mt-1 truncate">{s.location}</div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="text-[12px] font-bold text-gray-500">没有匹配到店铺</div>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">互助</div>
                  {helpResults.length ? (
                    <div className="space-y-3">
                      {helpResults.slice(0, 6).map(r => (
                        <div key={r.id} className="bg-white border-3 border-black rounded-3xl p-4 shadow-[6px_6px_0px_#000000]">
                          <div className="flex items-center justify-between gap-3">
                            <div className="font-black text-sm">{r.task}</div>
                            <div className="font-black italic text-[#FF453A]">{r.reward}</div>
                          </div>
                          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{r.from} → {r.to}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-[12px] font-bold text-gray-500">没有匹配到互助需求</div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  };

  const MessagesOverlay = () => {
    const systemMsgs = [
      { id: 's1', title: '欢迎来到 由你吃', desc: '智能搜索、盲盒、接力配送已上线。', time: '刚刚' },
      { id: 's2', title: '流动摊位提示', desc: '流动摊位不支持配送/堂食，建议到现场购买。', time: '今天' }
    ];
    const orderMsgs = [
      { id: 'o1', title: '接力配送规则', desc: '外部骑手到接力点后自动触发校内接力请求。', time: '今天' },
      ...(orderStatus ? [{ id: 'o2', title: '订单状态更新', desc: orderStatus === 'relay_stage_1' ? 'Stage1 校外配送中' : orderStatus === 'relay_stage_2' ? 'Stage2 校友接力中' : '已送达，欢迎评价', time: '实时' }] : [])
    ];
    const helpMsgs = [
      { id: 'h1', title: '互助提醒', desc: '接单后请按路线完成，送达后点击「送达」。', time: '今天' }
    ];

    const list = messagesTab === '系统' ? systemMsgs : messagesTab === '订单' ? orderMsgs : helpMsgs;

    return (
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[550] flex items-center justify-center p-4">
        <div className="bg-white border-3 border-black rounded-[32px] w-full max-w-2xl shadow-[10px_10px_0px_#000000] overflow-hidden">
          <div className="p-5 border-b-3 border-black flex items-center justify-between">
            <div>
              <div className="text-[10px] font-black text-gray-400 italic uppercase tracking-widest">Inbox</div>
              <div className="text-2xl font-black italic tracking-tighter">消息</div>
            </div>
            <button onClick={() => setIsMessagesOpen(false)} className="bg-black text-white p-2 rounded-full">
              <X size={18} />
            </button>
          </div>

          <div className="p-5 border-b border-black/10 flex items-center gap-2">
            {['系统','订单','互助'].map(t => (
              <button
                key={t}
                onClick={() => setMessagesTab(t)}
                className={`px-4 py-2 rounded-2xl font-black text-[12px] border-2 border-black ${messagesTab === t ? 'bg-black text-white' : 'bg-white text-black/70'}`}
              >
                {t}
              </button>
            ))}
            <div className="flex-1" />
            <button onClick={() => { setIsPioneerOpen(true); setIsMessagesOpen(false); }} className="px-4 py-2 rounded-2xl bg-[#FFD600] border-2 border-black font-black text-[12px]">
              配送员面板
            </button>
          </div>

          <div className="p-5 space-y-3 max-h-[70vh] overflow-y-auto no-scrollbar">
            {list.map(m => (
              <div key={m.id} className="bg-white border-3 border-black rounded-3xl p-5 shadow-[6px_6px_0px_#000000]">
                <div className="flex items-center justify-between gap-3">
                  <div className="font-black italic text-base">{m.title}</div>
                  <div className="text-[10px] font-black text-gray-400">{m.time}</div>
                </div>
                <div className="text-[12px] font-bold text-gray-600 mt-2 leading-relaxed">{m.desc}</div>
                {m.id === 'o1' && (
                  <button onClick={() => { setIsRelayRulesOpen(true); setIsMessagesOpen(false); }} className="mt-3 px-4 py-2 rounded-2xl bg-gray-50 border-2 border-black font-black text-[12px]">
                    查看接力配送规则
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const PioneerOverlay = () => {
    const [orders, setOrders] = useState([
      { id: 'p1', from: '接力点：南门', to: '湖畔5栋 512', status: 'pending' },
      { id: 'p2', from: '接力点：一食堂', to: '荔园2栋 1203', status: 'pending' }
    ]);

    const take = (id) => setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'picked' } : o));
    const done = (id) => setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'done' } : o));

    return (
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[550] flex items-center justify-center p-4">
        <div className="bg-white border-3 border-black rounded-[32px] w-full max-w-2xl shadow-[10px_10px_0px_#000000] overflow-hidden">
          <div className="p-5 border-b-3 border-black flex items-center justify-between">
            <div>
              <div className="text-[10px] font-black text-gray-400 italic uppercase tracking-widest">Student Runner</div>
              <div className="text-2xl font-black italic tracking-tighter">学生配送员面板</div>
            </div>
            <button onClick={() => setIsPioneerOpen(false)} className="bg-black text-white p-2 rounded-full">
              <X size={18} />
            </button>
          </div>

          <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto no-scrollbar">
            <div className="bg-[#FFD600] border-3 border-black rounded-3xl p-5 shadow-[6px_6px_0px_#000000]">
              <div className="font-black italic">工作流</div>
              <div className="text-[12px] font-bold text-black/70 mt-2">接单 → 扫码收货（从骑手处接收）→ 上楼送达 → 点击送达</div>
            </div>

            {orders.map(o => (
              <div key={o.id} className="bg-white border-3 border-black rounded-3xl p-5 shadow-[6px_6px_0px_#000000]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">FROM</div>
                    <div className="font-black">{o.from}</div>
                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-3">TO</div>
                    <div className="font-black">{o.to}</div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-[10px] font-black border-2 border-black ${o.status === 'pending' ? 'bg-white' : o.status === 'picked' ? 'bg-[#4C7DFF] text-white' : 'bg-[#34C759]'}`}>
                    {o.status === 'pending' ? '待接单' : o.status === 'picked' ? '配送中' : '已完成'}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-5">
                  <button
                    onClick={() => take(o.id)}
                    disabled={o.status !== 'pending'}
                    className={`py-3 rounded-2xl border-3 border-black shadow-[6px_6px_0px_#000000] font-black ${o.status === 'pending' ? 'bg-[#FFD600]' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                  >
                    扫码收货
                  </button>
                  <button
                    onClick={() => done(o.id)}
                    disabled={o.status !== 'picked'}
                    className={`py-3 rounded-2xl border-3 border-black shadow-[6px_6px_0px_#000000] font-black ${o.status === 'picked' ? 'bg-[#34C759]' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                  >
                    点击送达
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const RelayRulesPage = () => (
    <div className="fixed inset-0 bg-white z-[560] overflow-y-auto animate-in fade-in slide-in-from-right duration-300">
      <div className="p-4 sm:p-6 max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-[10px] font-black text-gray-400 italic uppercase tracking-widest">Relay Delivery</div>
            <div className="text-3xl font-black italic tracking-tighter">接力配送规则</div>
          </div>
          <button onClick={() => setIsRelayRulesOpen(false)} className="bg-black text-white p-3 rounded-2xl shadow-[4px_4px_0px_#FFD600]">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-6 pb-28">
          <div className="bg-[#FFD600] border-4 border-black rounded-[32px] p-6 shadow-[10px_10px_0px_#000000]">
            <div className="font-black italic text-lg">目标</div>
            <div className="text-sm font-bold text-black/70 mt-2 leading-relaxed">
              用“校外物流 + 校内接力”两段完成到床配送，覆盖率更高，也更可控。
            </div>
          </div>

          <div className="bg-white border-4 border-black rounded-[32px] p-6 shadow-[10px_10px_0px_#000000]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#FF9F0A] border-3 border-black shadow-[4px_4px_0px_#000000] flex items-center justify-center">
                <Truck size={18} className="text-white" />
              </div>
              <div>
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Stage 1</div>
                <div className="text-lg font-black italic">校外配送（第三方骑手）</div>
              </div>
            </div>
            <div className="mt-4 text-sm font-bold text-gray-700 leading-relaxed">
              外部骑手按美团/饿了么等第三方状态配送至校内指定接力点（例如宿舍楼下/校门口接力点）。
            </div>
            <div className="mt-4 bg-gray-50 border-3 border-black rounded-2xl p-4 shadow-[6px_6px_0px_#000000]">
              <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">用户侧显示</div>
              <div className="font-black italic mt-1">顶部状态岛：Stage 1 校外配送中</div>
              <div className="text-[12px] font-bold text-gray-600 mt-2">消息页会同步一条“订单状态更新”。</div>
            </div>
          </div>

          <div className="bg-white border-4 border-black rounded-[32px] p-6 shadow-[10px_10px_0px_#000000]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#007AFF] border-3 border-black shadow-[4px_4px_0px_#000000] flex items-center justify-center">
                <HandHelping size={18} className="text-white" />
              </div>
              <div>
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Stage 2</div>
                <div className="text-lg font-black italic">校内接力（学生配送员）</div>
              </div>
            </div>
            <div className="mt-4 text-sm font-bold text-gray-700 leading-relaxed">
              当外部骑手到达接力点后，系统自动生成“接力请求”，推送到学生配送员端。
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-gray-50 border-3 border-black rounded-2xl p-4 shadow-[6px_6px_0px_#000000]">
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">配送员在哪里接单？</div>
                <div className="font-black italic mt-1">学生配送员面板</div>
                <div className="text-[12px] font-bold text-gray-600 mt-2">入口：消息页右上角「配送员面板」，或 我的 → Settings → 成为 配送员。</div>
              </div>
              <div className="bg-gray-50 border-3 border-black rounded-2xl p-4 shadow-[6px_6px_0px_#000000]">
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">配送员操作流程</div>
                <div className="text-[12px] font-bold text-gray-700 mt-2">接单 → 扫码收货（从骑手处接收）→ 上楼送达 → 点击送达</div>
              </div>
            </div>
            <div className="mt-4 bg-gray-50 border-3 border-black rounded-2xl p-4 shadow-[6px_6px_0px_#000000]">
              <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">用户侧显示</div>
              <div className="font-black italic mt-1">顶部状态岛：Stage 2 校友接力中</div>
              <div className="text-[12px] font-bold text-gray-600 mt-2">弹出提示：校友接手，正在上楼送往床边。</div>
            </div>
          </div>

          <div className="bg-white border-4 border-black rounded-[32px] p-6 shadow-[10px_10px_0px_#000000]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#34C759] border-3 border-black shadow-[4px_4px_0px_#000000] flex items-center justify-center">
                <Star size={18} className="text-black" />
              </div>
              <div>
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Stage 3</div>
                <div className="text-lg font-black italic">送达 & 评价</div>
              </div>
            </div>
            <div className="mt-4 text-sm font-bold text-gray-700 leading-relaxed">
              送达后会弹出评价弹窗，用户可给星级与文字反馈，帮助优化推荐与热度。
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  
  const HomeRankItem = ({ item }) => { 
    const isHot = item.hot >= 750; 
    const statusText = isHot ? '热门' : '空闲'; 
    const barColor = isHot ? '#FF453A' : '#34C759'; 
    const barWidth = `${Math.min(100, Math.max(0, (item.hot / 1000) * 100))}%`; 
 
    return ( 
      <div className="bg-white border-4 border-black rounded-[28px] p-6 shadow-[10px_10px_0px_#000000] cursor-pointer min-w-[320px] sm:min-w-[520px]" onClick={() => setShowFullRank(true)}> 
        <div className="flex items-start justify-between gap-6"> 
          <div className="flex items-center gap-4 min-w-0"> 
            <div className="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center font-black italic text-[12px] flex-shrink-0"> 
              {item.rank} 
            </div> 
            <div className="min-w-0"> 
              <div className="font-black italic text-lg truncate">{item.name}</div> 
            </div> 
          </div> 
          <div className="flex items-center gap-3 flex-shrink-0"> 
            <div className="text-right"> 
              <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">STATUS</div> 
              <div className="text-xl font-black italic">{statusText}</div> 
            </div> 
            <div className={`w-9 h-9 rounded-xl border-2 border-black flex items-center justify-center ${isHot ? 'bg-[#FF453A] text-white' : 'bg-[#34C759] text-black'}`}> 
              {isHot ? <Flame size={18} /> : <Wind size={18} />} 
            </div> 
          </div> 
        </div> 
        <div className="mt-5 h-5 bg-white border-3 border-black rounded-full overflow-hidden"> 
          <div 
            className="h-full" 
            style={{ 
              width: barWidth, 
              backgroundColor: barColor, 
              backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.32) 0 12px, rgba(255,255,255,0) 12px 24px)' 
            }} 
          /> 
        </div> 
      </div> 
    ); 
  }; 
  
  const ModalRankItem = ({ item }) => ( 
    <div onClick={() => item.storeId && openStoreById(item.storeId)} className={`flex items-center gap-4 bg-white border-[3px] border-black rounded-2xl p-3 shadow-[4px_4px_0px_#000000] mb-3 ${item.storeId ? 'cursor-pointer hover:translate-y-[-1px] transition-all' : ''}`}> 
       <div className={`w-10 h-10 border-2 border-black rounded-xl flex items-center justify-center font-black italic shadow-[2px_2px_0px_#000000] ${item.rank <= 3 ? 'bg-[#FFD600]' : 'bg-white'}`}> 
         {item.rank} 
       </div> 
       <div className="flex-1 min-w-0"> 
         <div className="flex justify-between items-center mb-1"> 
           <h4 className="font-black italic text-sm truncate">{item.name}</h4> 
           <ChevronRight size={16} /> 
         </div> 
         <div className="relative h-2 bg-gray-100 border border-black/10 rounded-full overflow-hidden flex items-center"> 
            <div className="h-full bg-[#FF6B00]" style={{ width: `${(item.hot/1000)*100}%` }} /> 
            <span className="absolute right-0 -top-1 text-[8px] font-black scale-75 text-gray-400">{item.hot} 热度</span> 
         </div> 
       </div> 
     </div> 
   ); 
  
  const StoreCard = ({ store }) => {
   const arrowIsYellow = Number(store.score) >= 4.9;
   const isMobileStall = !!store.isMobile;
    return ( 
      <div onClick={() => setViewingStore(store)} className="bg-white border-4 border-black rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-[10px_10px_0px_#000000] cursor-pointer group hover:translate-y-[-4px] transition-all relative"> 
        <div className="h-40 sm:h-52 overflow-hidden relative border-b-4 border-black"> 
          <img src={store.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" /> 
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-black text-white px-3 py-1 rounded-xl text-[10px] font-black italic shadow-[4px_4px_0px_#000000]">★ {store.score}</div> 
          {isMobileStall ? (
            <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-[#FFD600] text-black px-3 py-1 rounded-xl text-[10px] font-black italic border-2 border-black">流动摊位</div>
          ) : (
            <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-white/90 backdrop-blur-md border-2 border-black px-3 py-1 rounded-xl text-[10px] font-black italic">{store.category}</div>
          )}
        </div> 
        <div className="p-4 sm:p-6"> 
          <div className="flex items-start justify-between gap-3"> 
            <h3 className="text-lg sm:text-2xl font-black italic tracking-tight leading-tight">{store.name}</h3> 
            <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">{store.subCategory}</div>
          </div>

          <div className="mt-3 sm:mt-4 bg-gray-100 border-2 border-black/10 rounded-xl px-3 sm:px-4 py-3 flex items-center gap-2">
            <MapPin size={14} className="text-gray-400" />
            <div className="text-[10px] font-black text-gray-600 truncate">{store.location}</div>
            {isMobileStall && <span className="ml-auto text-[10px] font-black text-gray-400">不支持配送/堂食</span>}
          </div>

          <div className="flex flex-wrap gap-2 mt-3 sm:mt-4">
            {(store.commentTags || []).slice(0, 3).map(tag => (
              <span key={tag} className="text-[9px] sm:text-[10px] font-black bg-white border border-black/10 px-3 py-1 rounded-full text-gray-500">{tag}</span>
            ))}
          </div>

          <div className="flex items-center justify-between pt-5 mt-5 border-t-2 border-black/5"> 
            <span className="font-black text-[#FF6B00] italic text-base sm:text-lg">¥{store.price}<span className="text-[10px] text-gray-400">/人均</span></span> 
            <button className={`${isMobileStall ? 'bg-gray-200 text-gray-500 shadow-[4px_4px_0px_#E5E7EB]' : (arrowIsYellow ? 'bg-[#FFD600] text-black shadow-[4px_4px_0px_#000000]' : 'bg-black text-white shadow-[4px_4px_0px_#FFD600]')} w-12 h-12 rounded-full flex items-center justify-center border-3 border-black group-hover:translate-y-[-1px] transition-all`}>
              <ChevronRight size={20} />
            </button>
          </div> 
        </div> 
      </div> 
    );
  };

  const PostHelpOverlay = () => { 
    const [task, setTask] = useState(''); 
    const [from, setFrom] = useState(''); 
    const [to, setTo] = useState(''); 
    const [reward, setReward] = useState(''); 
 
    const publish = () => { 
      const next = { 
        id: Date.now(), 
        user: '我', 
        task: task.trim() || '需要帮助', 
        from: from.trim() || '未知地点', 
        to: to.trim() || '未知地点', 
        reward: reward.trim() || '面议', 
        time: '刚刚', 
        icon: <MessageSquarePlus size={20} />, 
        color: '#FFD600', 
        dist: 0 
      }; 
      setHelpRequests(prev => [next, ...prev]); 
      setLastPostedHelpId(next.id);
      setIsPostHelpOpen(false); 
      setShowHelpPostedToast(true); 
      setTimeout(() => setShowHelpPostedToast(false), 1800); 
    }; 
 
    return ( 
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[450] flex items-center justify-center p-4"> 
        <div className="bg-white border-4 border-black rounded-[40px] w-full max-w-md p-8 animate-in zoom-in-95 duration-300"> 
          <div className="flex justify-between items-center mb-6"> 
            <div> 
              <div className="text-[10px] font-black text-gray-400 italic uppercase tracking-widest">Broadcast</div> 
              <h2 className="text-2xl font-black italic tracking-tighter">发起求助 SOS</h2> 
            </div> 
            <button onClick={() => setIsPostHelpOpen(false)} className="bg-black text-white p-2 rounded-full"><X size={18} /></button> 
          </div> 
          <div className="space-y-4"> 
            <input value={task} onChange={(e) => setTask(e.target.value)} placeholder="你需要什么帮助？(如：代取外卖)" className="w-full border-3 border-black rounded-xl p-4 font-bold" /> 
            <div className="grid grid-cols-2 gap-4"> 
              <div className="relative"> 
                <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" /> 
                <input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="起点" className="w-full border-3 border-black rounded-xl p-4 pl-10 font-bold text-sm" /> 
              </div> 
              <div className="relative"> 
                <Navigation size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" /> 
                <input value={to} onChange={(e) => setTo(e.target.value)} placeholder="终点" className="w-full border-3 border-black rounded-xl p-4 pl-10 font-bold text-sm" /> 
              </div> 
            </div> 
            <input value={reward} onChange={(e) => setReward(e.target.value)} placeholder="提供什么报酬？(如：¥5 或 一瓶可乐)" className="w-full border-3 border-black rounded-xl p-4 font-bold" /> 
            <button onClick={publish} className="w-full bg-[#FF453A] text-white border-3 border-black py-4 rounded-2xl shadow-[6px_6px_0px_#000000] font-black text-lg mt-4">发布广播</button> 
          </div> 
        </div> 
      </div> 
    ); 
  }; 

  const FoodFilterOverlay = () => (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[450] flex items-center justify-center p-4">
      <div className="bg-white border-3 border-black rounded-[32px] w-full max-w-md p-7 shadow-[10px_10px_0px_#000000]">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-black text-gray-400 italic uppercase tracking-widest">Filter</div>
            <div className="text-2xl font-black italic tracking-tighter">筛选</div>
          </div>
          <button onClick={() => setIsFoodFilterOpen(false)} className="bg-black text-white p-2 rounded-full">
            <X size={18} />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                <Route size={14} />
                距离
              </div>
              <div className="text-[12px] font-black italic text-black">≤ {filterMaxDist}m</div>
            </div>
            <input type="range" min={100} max={3000} step={50} value={filterMaxDist} onChange={(e) => setFilterMaxDist(Number(e.target.value))} className="w-full accent-[#FF6B00]" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                <Wallet size={14} />
                价位
              </div>
              <div className="text-[12px] font-black italic text-black">≤ ¥{filterMaxPrice}</div>
            </div>
            <input type="range" min={5} max={80} step={1} value={filterMaxPrice} onChange={(e) => setFilterMaxPrice(Number(e.target.value))} className="w-full accent-[#FF6B00]" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                <Star size={14} />
                评分
              </div>
              <div className="text-[12px] font-black italic text-black">≥ {filterMinScore.toFixed(1)}</div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[0, 4.0, 4.5, 4.8].map(v => (
                <button
                  key={v}
                  onClick={() => setFilterMinScore(v)}
                  className={`py-2 rounded-2xl font-black text-[10px] border-2 border-black transition-all ${filterMinScore === v ? 'bg-black text-white' : 'bg-white text-black/70'}`}
                >
                  {v === 0 ? '不限' : `≥${v}`}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => { setFilterMaxDist(1500); setFilterMaxPrice(40); setFilterMinScore(4.5); }}
              className="bg-white border-3 border-black py-3 rounded-2xl shadow-[6px_6px_0px_#000000] font-black"
            >
              重置
            </button>
            <button
              onClick={() => setIsFoodFilterOpen(false)}
              className="bg-[#FFD600] border-3 border-black py-3 rounded-2xl shadow-[6px_6px_0px_#000000] font-black"
            >
              应用
            </button>
          </div>
        </div>
      </div>
    </div>
  );
  
  const AcceptHelpOverlay = () => {
    const req = helpRequests.find(r => r.id === activeHelpId);
    if (!req) return null;

    const isComplete = helpModalMode === 'complete';

    const confirm = () => {
      if (isComplete) {
        setHelpRequests(prev => prev.map(r => r.id === req.id ? { ...r, status: 'done', time: '已完成' } : r));
        setIsAcceptHelpOpen(false);
        setActiveHelpId(null);
        setHelpModalMode('accept');
        return;
      }

      setHelpRequests(prev => prev.map(r => r.id === req.id ? { ...r, status: 'in_progress', acceptedBy: '我', time: '刚刚' } : r));
      setIsAcceptHelpOpen(false);
      setActiveHelpId(null);
      setHelpModalMode('accept');
    };

    return (
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[450] flex items-center justify-center p-4">
        <div className="bg-white border-3 border-black rounded-[32px] w-full max-w-md p-7 shadow-[10px_10px_0px_#000000]">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] font-black text-gray-400 italic uppercase tracking-widest">{isComplete ? 'Complete' : 'Accept'}</div>
              <div className="text-2xl font-black italic tracking-tighter">{isComplete ? '确认送达' : '确认接单'}</div>
            </div>
            <button onClick={() => { setIsAcceptHelpOpen(false); setActiveHelpId(null); setHelpModalMode('accept'); }} className="bg-black text-white p-2 rounded-full">
              <X size={18} />
            </button>
          </div>

          <div className="mt-6 bg-gray-50 border-3 border-black rounded-3xl p-5 shadow-[6px_6px_0px_#000000]">
            <div className="font-black text-base">{req.task}</div>
            <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-2">{req.from} → {req.to}</div>
            <div className="flex items-center justify-between mt-4">
              <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Reward</div>
              <div className="font-black italic text-[#FF453A]">{req.reward}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-6">
            <button
              onClick={() => { setIsAcceptHelpOpen(false); setActiveHelpId(null); setHelpModalMode('accept'); }}
              className="bg-white border-3 border-black py-3 rounded-2xl shadow-[6px_6px_0px_#000000] font-black"
            >
              取消
            </button>
            <button
              onClick={confirm}
              className={`border-3 border-black py-3 rounded-2xl shadow-[6px_6px_0px_#000000] font-black ${isComplete ? 'bg-[#34C759]' : 'bg-[#FFD600]'}`}
            >
              {isComplete ? '确认完成' : '确认接单'}
            </button>
          </div>
        </div>
      </div>
    );
  };

   return ( 
     <div className="min-h-screen bg-[#FDFDFD] text-[#1A1A1A] font-sans pb-32"> 
       {orderStatus && (
         <div className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] z-[600] animate-in slide-in-from-top duration-500">
          <div className={`p-4 rounded-[24px] border-4 border-black shadow-[6px_6px_0px_#000000] flex items-center justify-between transition-colors ${
            orderStatus === 'relay_stage_1' ? 'bg-[#FF9F0A]' : orderStatus === 'relay_stage_2' ? 'bg-[#007AFF]' : 'bg-[#34C759]'
          }`}>
             <div className="flex items-center gap-3">
               <div className="bg-white p-2 rounded-xl border-2 border-black">
                {orderStatus === 'relay_stage_1' ? <Truck size={20} /> : orderStatus === 'relay_stage_2' ? <User size={20} /> : <Star size={20} />}
               </div>
               <div className="text-white">
                 <p className="text-[10px] font-black italic uppercase opacity-80">
                  {orderStatus === 'relay_stage_1'
                    ? 'Stage 1: 校外配送中'
                    : orderStatus === 'relay_stage_2'
                    ? 'Stage 2: 校友接力中'
                    : 'Stage 3: 已送达'}
                 </p>
                 <p className="font-black italic text-sm">
                  {orderStatus === 'relay_stage_1'
                    ? '骑手正在前往校园接力点...'
                    : orderStatus === 'relay_stage_2'
                    ? '校友 [张同学] 已取餐，正在上楼...'
                    : '已送达床边，欢迎给个评分'}
                 </p>
               </div>
             </div>
            <button onClick={() => setOrderStatus(null)} className="text-white/50 hover:text-white"><X size={18} /></button>
           </div>
         </div>
       )}
        
       {viewingStore && ( 
       <div className="fixed inset-0 bg-gray-50 z-[250] overflow-y-auto animate-in fade-in slide-in-from-bottom duration-500 pb-40"> 
           <div className="relative h-72 border-b-8 border-black"> 
             <img src={viewingStore.img} className="w-full h-full object-cover" alt="" /> 
             <button
               onClick={() => { setViewingStore(null); setActiveAction(null); }}
               className="absolute top-12 left-6 bg-white border-4 border-black p-3 rounded-2xl shadow-[6px_6px_0px_#000000]"
             > 
               <ChevronLeft size={24} /> 
             </button> 
           </div> 
 
           <div className="p-8 space-y-8 bg-white rounded-t-[40px] -mt-10 relative z-10"> 
             <div className="space-y-4"> 
               <div className="flex items-center gap-2"> 
                {viewingStore.isMobile ? (
                  <span className="text-black font-black text-[10px] italic border-2 border-black px-2 py-1 rounded-full uppercase bg-[#FFD600]">流动摊位 · 不支持配送/堂食</span>
                ) : (
                  <span className="text-[#32D74B] font-black text-[10px] italic border-2 border-[#32D74B] px-2 py-1 rounded-full uppercase">Dorm-Direct Ready</span> 
                )}
               </div> 
               <h2 className="text-5xl font-black italic uppercase tracking-tighter leading-none">{viewingStore.name}</h2> 
 
               <div className="grid grid-cols-1 gap-3 pt-4"> 
                 <div className="flex items-start gap-4 bg-gray-100 border-4 border-black p-4 rounded-2xl"> 
                   <MapPin className="shrink-0" size={20} /> 
                   <div> 
                     <p className="text-[10px] font-black opacity-30 uppercase">商家地址</p> 
                     <p className="text-xs font-black">{viewingStore.location || '校内商家'}</p> 
                   </div> 
                 </div> 
                 <div className="flex gap-3"> 
                   <div className="flex-1 flex items-center gap-3 bg-gray-100 border-4 border-black p-4 rounded-2xl"> 
                     <Clock size={18} /> 
                     <span className="text-[10px] font-black">09:00 - 21:00</span> 
                   </div> 
                   <button className="flex-1 flex items-center gap-3 bg-gray-100 border-4 border-black p-4 rounded-2xl"> 
                     <Phone size={18} /> 
                     <span className="text-[10px] font-black">联系商家</span> 
                   </button> 
                 </div> 
               </div> 
             </div> 
 
           <div className="space-y-6"> 
             <div className="flex items-end justify-between gap-4">
               <h4 className="text-xl font-black italic uppercase border-l-8 border-black pl-4">在线点单</h4> 
               {!viewingStore.isMobile && (
                 <div className="text-[10px] font-black text-gray-400 italic whitespace-nowrap">价格来源：美团联动（参考）</div>
               )}
             </div>
              {viewingStore.isMobile ? (
                <div className="bg-gray-50 border-3 border-black rounded-[28px] p-6 shadow-[8px_8px_0px_#000000] text-center">
                  <div className="font-black italic text-lg">流动摊位暂不支持配送与堂食</div>
                  <div className="text-[12px] font-bold text-gray-500 mt-2">可以收藏或到现场购买</div>
                </div>
              ) : (
                <div className="space-y-4"> 
                  {(viewingStore.menu || []).map((item) => { 
                    const id = item.id || item.name;
                    const qty = cart[id] || 0;
                    return (
                      <div key={id} className="bg-white border-3 border-black rounded-[28px] shadow-[6px_6px_0px_#000000] overflow-hidden"> 
                        <div className="p-5 flex items-center gap-5"> 
                          <div className="w-20 h-20 rounded-3xl overflow-hidden flex-shrink-0 bg-gray-100"> 
                            <img
                              src={item.img || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=240&h=240&fit=crop"}
                              className="w-full h-full object-cover"
                              alt=""
                            />
                          </div>
                          <div className="flex-1 min-w-0"> 
                            <div className="font-black italic text-base truncate">{item.name}</div> 
                            {item.desc && (
                              <div className="text-[12px] font-bold text-gray-500 mt-1 leading-snug">{item.desc}</div>
                            )}
                            <div className="mt-3 flex items-center justify-between gap-4">
                              <div className="text-xl font-black italic text-[#FF6B00] whitespace-nowrap">¥{Number(item.price).toFixed(1)}</div>
                              <div className="flex items-center gap-3"> 
                                {qty > 0 && (
                                  <button onClick={() => handleRemoveFromCart(item)} className="w-10 h-10 rounded-xl flex items-center justify-center bg-gray-100 font-black">
                                    <Minus size={18}/>
                                  </button> 
                                )}
                                {qty > 0 && <span className="font-black italic w-6 text-center text-lg">{qty}</span>} 
                                <button onClick={() => handleAddToCart(item)} className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center">
                                  <Plus size={18}/>
                                </button> 
                              </div> 
                            </div>
                          </div> 
                        </div> 
                      </div>
                    );
                  })} 
                </div>
              )} 
            </div> 
           </div> 
 
          <div className="fixed bottom-0 left-0 w-full bg-white border-t-4 border-black/10 p-6 z-[260] flex gap-4"> 
            <button  
              onClick={() => setActiveAction('navigation')}
              className="flex-1 bg-white border-3 border-black py-5 rounded-[28px] shadow-[6px_6px_0px_#000000] flex items-center justify-center gap-3 font-black italic uppercase"
            > 
              <Navigation size={22} /> 
              <span className="text-sm">导航</span> 
            </button> 
 
            {!viewingStore.isMobile && (
              <button  
                onClick={() => setActiveAction('order')}
                disabled={cartTotal === 0}
                className={`flex-[2] flex items-center justify-between px-7 py-5 rounded-[28px] border-3 border-black transition-all ${cartTotal > 0 ? 'bg-[#32D74B] shadow-[6px_6px_0px_#000000]' : 'bg-gray-100 opacity-50'}`} 
              > 
                <div className="flex items-center gap-3"> 
                  <ShoppingCart size={22} /> 
                  <span className="text-xl font-black italic">¥{cartTotal.toFixed(1)}</span> 
                </div> 
                <ArrowRight size={18} />
              </button>
            )}
          </div> 
         </div> 
       )} 
 
       {activeAction === 'order' && viewingStore && (
        <div className="fixed inset-0 bg-black/80 z-[550] flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-white border-[6px] border-black rounded-[40px] w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-300">
             <div className="p-8 space-y-6">
               <div className="flex justify-between items-center">
                 <h3 className="text-2xl font-black italic uppercase">确认接力配送</h3>
                 <button onClick={() => setActiveAction(null)}><X size={24}/></button>
               </div>
 
               <div className="bg-gray-100 p-6 rounded-3xl border-4 border-black space-y-2">
                 <div className="flex justify-between font-black italic text-xs">
                   <span>商品小计</span>
                   <span>¥{cartTotal.toFixed(1)}</span>
                 </div>
                 <div className="flex justify-between font-black italic text-xs text-blue-600">
                   <span>校园接力费</span>
                   <span>¥{relayFee.toFixed(1)}</span>
                 </div>
                 <div className="flex justify-between font-black italic text-xs text-orange-600">
                   <span>平台调度费</span>
                   <span>¥{platformFee.toFixed(1)}</span>
                 </div>
                 <div className="pt-2 border-t-2 border-black/10 flex justify-between font-black text-lg">
                   <span>合计</span>
                   <span className="text-[#FF453A]">¥{orderTotal.toFixed(1)}</span>
                 </div>
               </div>
 
               <div className="relative">
                 <Home className="absolute left-4 top-1/2 -translate-y-1/2 text-black/30" size={18} />
                 <input
                   value={deliveryAddress}
                   onChange={(e) => setDeliveryAddress(e.target.value)}
                   type="text"
                   placeholder="配送至：如 13号楼 402"
                   className="w-full h-14 pl-12 pr-4 bg-gray-100 border-4 border-black rounded-2xl font-black italic text-sm"
                 />
               </div>
 
               <button
                 onClick={triggerOrderFlow}
                 className="w-full bg-black text-white py-6 rounded-[32px] font-black text-xl italic uppercase shadow-[6px_6px_0px_#32D74B]"
               >
                 支付并启动接力
               </button>
             </div>
           </div>
         </div>
       )}
 
       {activeAction === 'navigation' && (
         <div className="fixed inset-0 bg-white z-[600] animate-in fade-in">
           <div className="h-full flex flex-col p-8">
             <div className="flex justify-between items-center mb-12">
               <h3 className="text-4xl font-black italic uppercase">Travel Guide</h3>
               <button onClick={() => setActiveAction(null)} className="bg-black text-white p-4 rounded-2xl"><X size={24}/></button>
             </div>
             <div className="flex-1 border-8 border-black rounded-[60px] flex items-center justify-center bg-gray-50 relative">
               <Navigation size={64} className="text-[#32D74B] animate-pulse rotate-45" />
               <p className="absolute bottom-12 font-black italic uppercase opacity-40">距离目的地还有 320 米</p>
             </div>
             <button onClick={() => setActiveAction(null)} className="mt-8 w-full bg-black text-white py-6 rounded-[32px] font-black italic uppercase">结束导航</button>
           </div>
         </div>
       )}
        
       {showFullRank && ( 
         <div className="fixed inset-0 bg-black/80 z-[300] flex items-center justify-center p-4 backdrop-blur-md"> 
            <div className="bg-white border-[4px] border-black rounded-[32px] w-full max-w-md max-h-[85vh] overflow-hidden flex flex-col shadow-[12px_12px_0px_#FF6B00]"> 
               <div className="p-6 bg-[#FF453A] border-b-4 border-black flex justify-between items-center text-white"> 
                  <div className="flex items-center gap-2"> 
                     <Trophy size={24} /> 
                     <h3 className="text-2xl font-black italic uppercase tracking-tighter">TOP 20 热度榜</h3> 
                  </div> 
                  <button onClick={() => setShowFullRank(false)} className="bg-black text-white p-2 rounded-full"><X size={18}/></button> 
               </div> 
               <div className="flex-1 overflow-y-auto p-4 space-y-2 no-scrollbar bg-[#F8F9FA]"> 
                  <div className="text-[10px] font-black text-gray-400 italic mb-4">* 数据由今日浏览量与搜索量实时生成</div> 
                  {top20Data.map(item => <ModalRankItem key={item.rank} item={item} />)} 
               </div> 
            </div> 
         </div> 
       )} 
  
       {isBlindBoxOpen && ( 
         <div className="fixed inset-0 bg-black/90 z-[300] flex items-center justify-center p-6 backdrop-blur-xl"> 
          <div className="bg-white border-4 border-black rounded-[44px] w-full max-w-md overflow-hidden shadow-[15px_15px_0px_#000000] animate-in zoom-in-95"> 
            <div className={`${bbMoodMeta.tone} ${bbMoodMeta.text} p-6 border-b-4 border-black flex justify-between items-center`}> 
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-white/20 border-2 border-black/20 rounded-2xl flex items-center justify-center">
                  {bbMoodMeta.icon}
                </div>
                <div>
                  <div className="text-[10px] font-black italic uppercase opacity-80 tracking-widest">Mood Sensing</div>
                  <h2 className="text-2xl font-black italic tracking-tighter">美食盲盒</h2> 
                </div>
              </div>
              <button
                onClick={() => { setIsBlindBoxOpen(false); setBlindBoxResult(null); setIsRolling(false); }}
                className="bg-black text-white p-2 rounded-full"
              >
                <X size={18} />
              </button> 
            </div> 
            <div className="p-7 flex flex-col items-center gap-6"> 
              <div className="w-full bg-white border-3 border-black rounded-[28px] shadow-none p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[12px] font-black italic tracking-tight">{bbMoodMeta.title}</div>
                    <div className="text-[10px] font-bold text-gray-500 mt-1">{bbMoodMeta.hint}</div>
                  </div>
                  <div className="bg-black text-white px-3 py-1 rounded-full text-[10px] font-black italic">由你吃 1.0</div>
                </div>
              </div>
 
                {isRolling ? ( 
                  <div className="flex flex-col items-center gap-6"> 
                     <div className="relative">
                       <div className="absolute inset-0 bg-[#FFD600] rounded-full blur-3xl opacity-30 animate-pulse" />
                       <Dices size={56} className="animate-spin text-[#FF6B00] relative z-10" /> 
                     </div>
                     <p className="font-black italic animate-pulse text-center">正在读懂你的情绪…<br /><span className="text-[10px] text-gray-500 font-bold">2 秒后揭晓</span></p> 
                  </div> 
                ) : blindBoxResult ? ( 
                  <div className="w-full space-y-6 text-center animate-in zoom-in duration-500"> 
                     <div className="relative">
                       <div className="absolute inset-0 bg-[#FFD600] rounded-full blur-3xl opacity-30 animate-pulse" />
                       <img src={blindBoxResult.img} className="w-48 h-48 mx-auto object-cover rounded-[40px] border-4 border-black relative z-10 shadow-[10px_10px_0px_#000000]" alt="" /> 
                     </div>
                     <div>
                       <h3 className="text-3xl font-black italic tracking-tighter">{blindBoxResult.name}</h3> 
                       <p className="text-gray-500 font-bold mt-2">{bbMood === '随缘' ? '命运的选择就是它了。' : '这家很懂你。'}</p>
                      <div className="mt-4 bg-gray-50 border-3 border-black rounded-2xl p-4 shadow-none text-left">
                         <div className="text-[10px] font-black uppercase text-gray-400">Mood Tip</div>
                         <div className="font-black italic mt-1">{bbMoodMeta.hint}</div>
                         <div className="text-[12px] font-bold text-gray-600 mt-2 leading-relaxed">{blindBoxResult.desc}</div>
                       </div>
                     </div>
                     <div className="flex gap-2">
                       <button onClick={() => setBlindBoxResult(null)} className="flex-1 border-3 border-black py-3 rounded-xl font-black text-sm hover:bg-gray-50">再抽一次</button>
                       <button onClick={() => {setViewingStore(blindBoxResult); setIsBlindBoxOpen(false); setBlindBoxResult(null);}} className="flex-1 bg-black text-white py-3 rounded-xl font-black text-sm shadow-[4px_4px_0px_#FFD600]">就吃这家</button> 
                     </div>
                  </div> 
                ) : ( 
                  <div className="w-full space-y-4">
                    <div className="w-full bg-white border-3 border-black rounded-[28px] shadow-none p-5">
                      <div className="flex items-center justify-between">
                        <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">我现在想</div>
                        <button
                          onClick={() => { setBbMood('随缘'); setBbTastes([]); setIsPriceLimitOn(false); setIsBlindBoxAdvancedOpen(false); }}
                          className="text-[10px] font-black text-gray-500"
                        >
                          重置
                        </button>
                      </div>
                      <div className="flex gap-2 overflow-x-auto no-scrollbar mt-4">
                        {[
                          { k: '随缘', tone: 'bg-[#FFD600]', text: 'text-black' },
                          { k: '想放纵', tone: 'bg-[#FF453A]', text: 'text-white' },
                          { k: '想清爽', tone: 'bg-[#34C759]', text: 'text-black' },
                          { k: '想来点辣', tone: 'bg-[#FF6B00]', text: 'text-white' },
                          { k: '想吃家乡味', tone: 'bg-[#4C7DFF]', text: 'text-white' },
                          { k: '想聚餐', tone: 'bg-[#AF52DE]', text: 'text-white' }
                        ].map(m => (
                          <button
                            key={m.k}
                            onClick={() => setBbMood(m.k)}
                            className={`px-4 py-3 rounded-2xl font-black text-[12px] whitespace-nowrap transition-all ${bbMood === m.k ? `${m.tone} ${m.text}` : 'bg-gray-50 text-black'} `}
                          >
                            {m.k}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center justify-between mt-5">
                        <button
                          onClick={() => setIsBlindBoxAdvancedOpen(v => !v)}
                          className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center gap-2"
                        >
                          <Filter size={14} />
                          更多条件
                          <ChevronDown size={14} className={`${isBlindBoxAdvancedOpen ? 'rotate-180' : ''} transition-transform`} />
                        </button>
                        <button
                          onClick={() => setIsPriceLimitOn(v => !v)}
                          className={`text-[10px] font-black px-3 py-1 rounded-full border-2 border-black transition-all ${isPriceLimitOn ? 'bg-black text-white' : 'bg-white text-black'}`}
                        >
                          {isPriceLimitOn ? `≤ ¥${maxPrice}` : '预算不限'}
                        </button>
                      </div>

                      {isBlindBoxAdvancedOpen && (
                        <div className="mt-5 space-y-5">
                          <div className={`${isPriceLimitOn ? '' : 'opacity-40 pointer-events-none select-none'}`}>
                            <div className="flex items-center justify-between text-[10px] font-black text-gray-400 mb-2">
                              <span>预算上限</span>
                              <span>0–80</span>
                            </div>
                            <div className="relative">
                              <div className="h-4 bg-white border-2 border-black rounded-full overflow-hidden">
                                <div className="h-full bg-[#FF6B00]" style={{ width: `${Math.min(100, Math.max(0, (maxPrice / 80) * 100))}%` }} />
                              </div>
                              <input
                                type="range"
                                min={0}
                                max={80}
                                step={1}
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(Number(e.target.value))}
                                className="absolute inset-0 w-full h-6 opacity-0 cursor-pointer accent-[#FF6B00]"
                              />
                            </div>
                          </div>

                          <div>
                            <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">口味（可选）</div>
                            <div className="flex flex-wrap gap-2 mt-3">
                              {['辣', '清淡', '甜', '面食'].map(t => {
                                const on = bbTastes.includes(t);
                                return (
                                  <button
                                    key={t}
                                    onClick={() => setBbTastes(prev => (prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]))}
                                    className={`px-4 py-2 rounded-2xl text-[10px] font-black transition-all shadow-[inset_0_0_0_1px_rgba(0,0,0,0.12)] ${on ? 'bg-black text-white' : 'bg-white text-black hover:bg-gray-50'}`}
                                  >
                                    {t}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={handleBlindBoxRoll}
                      className="w-full bg-[#FF6B00] border-4 border-black py-5 rounded-[28px] shadow-[10px_10px_0px_#000000] text-white font-black text-xl italic uppercase hover:translate-y-1 hover:shadow-none transition-all"
                    >
                      一键开箱
                    </button> 
                  </div>
                )} 
             </div> 
           </div> 
         </div> 
       )} 
  
      {/* 顶部导航 */} 
      <header className="p-4 sm:p-6 max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6"> 
        <div className="flex items-center gap-4"> 
          <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center shadow-[4px_4px_0px_#FFD600]"> 
            <Sparkles size={24} className="text-white" /> 
          </div> 
          <div>
           <h1 className="text-4xl font-black italic tracking-tighter uppercase leading-none">YOU-NI-CHI</h1> 
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 rounded-full bg-[#34C759]" />
              <span className="text-[10px] font-black uppercase tracking-[0.22em] text-gray-400">由你吃 · CAMPUS INTELLIGENCE</span>
            </div>
          </div>
        </div> 
 
        <div className="flex items-center gap-3 sm:gap-4 w-full sm:flex-1 sm:justify-end"> 
          <button onClick={() => setIsSearchOpen(true)} className="relative group w-full sm:max-w-xl text-left"> 
            <div className="w-full h-14 pl-12 pr-4 bg-white border-3 border-black rounded-2xl shadow-[6px_6px_0px_#000000] font-black italic text-sm flex items-center text-gray-400">
              智能搜索：流动摊位 / 店铺 / 互助…
            </div>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2" size={18} /> 
          </button> 
          <button onClick={() => setIsMessagesOpen(true)} className="relative w-14 h-14 bg-white border-3 border-black rounded-2xl shadow-[6px_6px_0px_#000000] flex items-center justify-center flex-shrink-0">
            <Bell size={22} />
            <span className="absolute top-2 right-2 w-3 h-3 bg-[#FF453A] rounded-full border-2 border-black" />
          </button>
        </div> 
      </header> 
  
       {/* 主内容区 */} 
       <main className="px-4 sm:px-6 space-y-8 sm:space-y-10 max-w-7xl mx-auto"> 
        {activeTab === 'home' ? ( 
          <> 
            <section className="bg-[#E5772F] border-4 border-black rounded-[40px] shadow-[12px_12px_0px_#000000] overflow-hidden relative"> 
              <div className="p-6 sm:p-10 md:p-12 flex items-center justify-between gap-8 sm:gap-10"> 
                <div className="text-white max-w-xl"> 
                  <div className="text-sm font-black italic uppercase tracking-widest">SURPRISE!</div>
                  <div className="text-3xl sm:text-4xl md:text-5xl font-black italic tracking-tighter mt-3">今日吃饭盲盒</div>
                  <div className="text-[12px] font-bold opacity-90 mt-4 leading-relaxed">不知道吃什么？摇一摇，交由命运决定。</div>
                  <button
                    onClick={() => setIsBlindBoxOpen(true)}
                    className="mt-7 bg-[#FFD600] text-black border-4 border-black px-7 py-4 rounded-2xl shadow-[6px_6px_0px_#000000] font-black italic uppercase"
                  >
                    点击配置 GO!
                  </button>
                </div> 
                <div className="hidden md:flex w-24 h-24 bg-white border-4 border-black rounded-[28px] shadow-[8px_8px_0px_#000000] items-center justify-center rotate-6">
                  <Dices size={34} className="text-black" />
                </div>
              </div> 
            </section>

            <section> 
              <div className="flex items-center justify-between mb-6"> 
                <div className="flex items-center gap-3">
                  <Activity size={18} className="text-[#FF453A]" />
                  <h2 className="text-2xl font-black italic">实时热度榜</h2> 
                </div>
                <button onClick={() => setShowFullRank(true)} className="text-sm font-black italic text-[#E5772F] flex items-center gap-2">
                  查看榜单 <ChevronRight size={18} />
                </button> 
              </div> 
              <div className="flex gap-5 overflow-x-auto no-scrollbar pb-2"> 
                 {top20Data.slice(0, 3).map(item => <HomeRankItem key={item.rank} item={item} />)} 
              </div> 
            </section> 
 
            <section> 
              <div className="flex items-center gap-2 mb-6">
                <Sparkles size={18} className="text-[#FFD600]" />
                <h2 className="text-2xl font-black italic">官方精选</h2> 
              </div>
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"> 
                 {storeList.map(store => <StoreCard key={store.id} store={store} />)} 
              </div> 
            </section> 
          </> 
        ) : activeTab === 'food' ? ( 
            <div className="space-y-8 animate-in slide-in-from-right duration-300"> 
             <div className="flex flex-col gap-4 border-b-4 border-black pb-8"> 
                <div className="flex items-center gap-3"> 
                  <div className="flex gap-2 overflow-x-auto no-scrollbar py-2 flex-1"> 
                    {["全部", ...categories.map(c => c.name)].map(c => ( 
                      <button key={c} onClick={() => {setSelectedCategory(c); setSubCategory('全部');}} className={`whitespace-nowrap px-6 py-3 rounded-2xl border-[3px] border-black font-black text-xs italic transition-all ${selectedCategory === c ? 'bg-[#FFD600] shadow-[4px_4px_0px_#000000] -translate-y-1' : 'bg-white shadow-[4px_4px_0px_#000000]'}`}> 
                        {c} 
                      </button> 
                    ))} 
                  </div> 
                  <button onClick={() => setIsFoodFilterOpen(true)} className="w-12 h-12 bg-white border-3 border-black rounded-2xl shadow-[6px_6px_0px_#000000] flex items-center justify-center">
                    <Filter size={20} />
                  </button>
                </div> 
                 {selectedCategory !== '全部' && (
                   <div className="flex gap-2 overflow-x-auto no-scrollbar py-1 animate-in slide-in-from-top duration-300">
                     {categories.find(c => c.name === selectedCategory)?.sub.map(sc => (
                       <button key={sc} onClick={() => setSubCategory(sc)} className={`whitespace-nowrap px-3 py-1 rounded-lg border-2 border-black font-black text-[8px] uppercase transition-all ${subCategory === sc ? 'bg-black text-white' : 'bg-white text-black'}`}>
                         {sc}
                       </button>
                     ))}
                   </div>
                 )}
              </div> 
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 pb-24"> 
               {storeList 
                 .filter(s => {
                    const categoryMatch = selectedCategory === "全部" || s.category === selectedCategory;
                    const subCategoryMatch = subCategory === "全部" || !subCategory || s.subCategory === subCategory;
                   const dist = Number(s.dist);
                   const distMatch = Number.isFinite(dist) ? dist <= filterMaxDist : true;
                   const p = Number(s.price);
                   const priceMatch = Number.isFinite(p) ? p <= filterMaxPrice : true;
                   const score = Number(s.score);
                   const scoreMatch = filterMinScore === 0 ? true : (Number.isFinite(score) ? score >= filterMinScore : true);
                   return categoryMatch && subCategoryMatch && distMatch && priceMatch && scoreMatch;
                 }) 
                 .map(store => <StoreCard key={store.id} store={store} />) 
               } 
              </div> 
           </div> 
         ) : activeTab === 'sos' ? (
            <div className="px-6 space-y-6 animate-in slide-in-from-right duration-300 max-w-4xl mx-auto pb-24"> 
              <div className="flex justify-between items-end"> 
                 <h2 className="text-4xl font-black italic uppercase tracking-tighter leading-none">SOS Community</h2> 
                 <button onClick={() => setIsPostHelpOpen(true)} className="bg-[#FF453A] text-white border-3 border-black p-4 rounded-2xl shadow-[6px_6px_0px_#000000] active:translate-y-1 transition-all"> 
                    <MessageSquarePlus size={24} /> 
                 </button> 
              </div> 
              {showHelpPostedToast && (
                <div className="bg-[#FFD600] border-3 border-black rounded-2xl p-4 shadow-[6px_6px_0px_#000000] animate-in slide-in-from-top duration-300">
                  <div className="font-black italic">已发布广播</div>
                  <div className="text-[10px] font-bold text-black/70 mt-1">你的需求已出现在列表顶部</div>
                </div>
              )}
              <div className="bg-black text-white rounded-[32px] p-6 shadow-[10px_10px_0px_#FFD600] border-4 border-black space-y-4"> 
                 <div className="flex items-center gap-2 mb-2"> 
                    <Route size={20} className="text-[#FFD600]" /> 
                    <span className="text-xs font-black italic uppercase tracking-widest">Your Current Route</span> 
                 </div> 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4"> 
                    <div className="relative"> 
                       <LocateFixed size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FFD600]" /> 
                       <input value={myLocation} onChange={(e) => setMyLocation(e.target.value)} placeholder="当下位置" className="w-full bg-white/10 border-2 border-white/20 rounded-xl p-3 pl-10 text-sm font-bold focus:bg-white/20 transition-all outline-none" /> 
                    </div> 
                    <div className="relative"> 
                       <Target size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FFD600]" /> 
                       <input value={myDestination} onChange={(e) => setMyDestination(e.target.value)} placeholder="目的地" className="w-full bg-white/10 border-2 border-white/20 rounded-xl p-3 pl-10 text-sm font-bold focus:bg-white/20 transition-all outline-none" /> 
                    </div> 
                 </div> 
                 <button onClick={() => { setIsMatching(true); setTimeout(() => setIsMatching(false), 2000); }} className="w-full bg-[#FFD600] text-black py-4 rounded-2xl font-black italic">
                    {isMatching ? "匹配中..." : "寻找顺路需求"}
                 </button>
              </div> 
              <div className="space-y-4"> 
                {helpRequests.map(req => ( 
                  <div key={req.id} className={`bg-white border-3 border-black rounded-[24px] p-5 shadow-[6px_6px_0px_#000000] flex items-center justify-between ${req.id === lastPostedHelpId ? 'bg-[#FFF6CC]' : ''}`}> 
                    <div className="flex items-center gap-4"> 
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center border-2 border-black" style={{ backgroundColor: req.color }}>{req.icon}</div> 
                      <div> 
                         <div className="font-black text-sm">{req.task}</div> 
                         <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{req.from} → {req.to}</div> 
                         {req.status === 'in_progress' && (
                           <div className="mt-1 text-[10px] font-black text-gray-500 italic">进行中 · {req.acceptedBy || '已接单'}</div>
                         )}
                         {req.status === 'done' && (
                           <div className="mt-1 text-[10px] font-black text-gray-500 italic">已完成</div>
                         )}
                      </div> 
                    </div> 
                    <div className="text-right"> 
                       <div className="font-black text-[#FF453A] italic">{req.reward}</div> 
                       {req.status === 'open' ? (
                         <button
                           onClick={() => { setActiveHelpId(req.id); setHelpModalMode('accept'); setIsAcceptHelpOpen(true); }}
                           className="bg-black text-white text-[10px] px-4 py-2 rounded-lg font-black uppercase mt-2"
                         >
                           接单
                         </button>
                       ) : req.status === 'in_progress' && req.acceptedBy === '我' ? (
                         <button
                           onClick={() => { setActiveHelpId(req.id); setHelpModalMode('complete'); setIsAcceptHelpOpen(true); }}
                           className="bg-[#34C759] text-black text-[10px] px-4 py-2 rounded-lg font-black uppercase mt-2 border-2 border-black"
                         >
                           送达
                         </button>
                       ) : (
                         <button className="bg-gray-200 text-gray-500 text-[10px] px-4 py-2 rounded-lg font-black uppercase mt-2 cursor-not-allowed">
                           已被接单
                         </button>
                       )}
                    </div> 
                  </div> 
                ))} 
              </div> 
            </div> 
         ) : ( 
            <div className="animate-in fade-in duration-500 space-y-6 max-w-3xl mx-auto pb-24"> 
              <div className="bg-black text-white border-4 border-black rounded-[44px] p-8 shadow-[12px_12px_0px_#FFD600] relative overflow-hidden"> 
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#FFD600] rounded-full blur-2xl opacity-30" />
                <div className="flex items-start justify-between gap-6 relative"> 
                  <div className="flex items-center gap-5"> 
                    <div className="w-20 h-20 bg-white border-4 border-black rounded-3xl flex items-center justify-center shadow-[6px_6px_0px_#FFD600] text-black"> 
                      <User size={40} /> 
                    </div> 
                    <div> 
                      <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-3 py-1 rounded-full text-[10px] font-black italic uppercase tracking-widest">
                        Dorm-Direct Ready
                      </div>
                      <h2 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter leading-none mt-3">Campus User</h2> 
                      <p className="text-xs font-black opacity-70 mt-2">ID: 178****1234 · 校内用户</p> 
                    </div> 
                  </div> 
                  <button
                    onClick={() => setMeOverlay({ title: '编辑资料', desc: '基础交互已就位：后续可接入昵称/头像/寝室信息等。' })}
                    className="bg-white text-black border-2 border-black px-4 py-2 rounded-2xl shadow-[4px_4px_0px_#000000] font-black text-xs italic uppercase flex items-center gap-2"
                  >
                    <Settings size={16} />
                    编辑
                  </button>
                </div> 
                <div className="mt-8 grid grid-cols-3 gap-3 relative">
                  {[
                    { k: '本周订单', v: '6' },
                    { k: '本月省时', v: '2h+' },
                    { k: '积分', v: '1280' }
                  ].map(item => (
                    <div key={item.k} className="bg-white/10 border border-white/10 rounded-3xl p-4">
                      <div className="text-[10px] font-black opacity-70 uppercase">{item.k}</div>
                      <div className="text-2xl font-black italic mt-1">{item.v}</div>
                    </div>
                  ))}
                </div>
              </div> 

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4"> 
                {[
                  { label: '我的收藏', icon: <Heart size={18} /> },
                  { label: '历史足迹', icon: <Clock size={18} /> },
                  { label: '优惠券', icon: <Tag size={18} /> },
                  { label: '配送地址', icon: <MapPin size={18} /> }
                ].map(item => ( 
                  <button
                    key={item.label}
                    onClick={() => setMeOverlay({ title: item.label, desc: item.label === '配送地址' ? '这里可管理默认寝室地址，用于到床配送。' : '基础功能已接入交互占位。' })}
                    className="bg-white border-3 border-black p-5 rounded-[24px] shadow-[6px_6px_0px_#000000] font-black italic text-left hover:translate-y-[-2px] transition-all"
                  > 
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-2xl bg-black text-white flex items-center justify-center border-2 border-black shadow-[3px_3px_0px_#FFD600]">
                        {item.icon}
                      </div>
                      <ChevronRight size={18} className="text-gray-400" />
                    </div>
                    <div className="mt-4 text-sm font-black">{item.label}</div>
                    {item.label === '配送地址' && (
                      <div className="mt-1 text-[10px] font-bold text-gray-400 truncate">
                        {deliveryAddress ? `默认：${deliveryAddress}` : '添加寝室门牌，支持到床配送'}
                      </div>
                    )}
                  </button> 
                ))} 
              </div> 

              <div className="bg-white border-4 border-black rounded-[32px] p-6 shadow-[10px_10px_0px_#000000]"> 
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <CreditCard size={18} />
                    <div className="text-sm font-black italic uppercase">My Wallet</div>
                  </div>
                  <button onClick={() => setMeOverlay({ title: '钱包明细', desc: '这里展示余额、接力券、会员权益与流水。' })} className="text-xs font-black italic underline decoration-2 underline-offset-4">查看明细</button>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { k: '余额', v: '¥0.0' },
                    { k: '接力券', v: '3' },
                    { k: '会员', v: 'Lite' }
                  ].map(item => (
                    <div key={item.k} className="bg-gray-100 border-3 border-black rounded-3xl p-4 shadow-[6px_6px_0px_#000000]">
                      <div className="text-[10px] font-black opacity-40 uppercase">{item.k}</div>
                      <div className="text-xl font-black italic mt-1">{item.v}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border-4 border-black rounded-[32px] p-6 shadow-[10px_10px_0px_#000000]"> 
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm font-black italic uppercase">Settings</div>
                  <div className="text-[10px] font-black text-gray-400 italic">由你吃 1.0</div>
                </div>
                <div className="space-y-3">
                  {[
                    { label: '消息通知', icon: <Bell size={18} /> },
                    { label: '支付与安全', icon: <CreditCard size={18} /> },
                    { label: '接力配送规则', icon: <Route size={18} /> },
                    { label: '成为 配送员', icon: <Award size={18} /> }
                  ].map(item => (
                    <button
                      key={item.label}
                      onClick={() => {
                        if (item.label === '接力配送规则') {
                          setIsRelayRulesOpen(true);
                          return;
                        }
                        if (item.label === '成为 配送员') {
                          setIsPioneerOpen(true);
                          return;
                        }
                        setMeOverlay({ title: item.label, desc: '基础功能已接入交互占位，可在后续接真实数据。' });
                      }}
                      className="w-full flex items-center justify-between bg-gray-50 border-3 border-black rounded-2xl p-4 shadow-[6px_6px_0px_#000000]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-black text-white flex items-center justify-center border-2 border-black shadow-[3px_3px_0px_#FFD600]">
                          {item.icon}
                        </div>
                        <div className="text-sm font-black">{item.label}</div>
                      </div>
                      <ChevronRight size={18} className="text-gray-400" />
                    </button>
                  ))}
                </div>
              </div>

              {orderStatus && (
                <div className="bg-[#FFD600] border-4 border-black rounded-[32px] p-6 shadow-[10px_10px_0px_#000000]">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-black opacity-50 uppercase">当前订单</div>
                      <div className="text-lg font-black italic mt-1">{orderStatus === 'relay_stage_1' ? '校外配送中' : '校内接力中'}</div>
                    </div>
                    <button onClick={() => setOrderStatus(null)} className="bg-black text-white px-4 py-2 rounded-2xl font-black text-xs italic uppercase shadow-[4px_4px_0px_#000000]">
                      结束追踪
                    </button>
                  </div>
                </div>
              )}
            </div> 
         )} 
       </main> 

      {showRatingModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[500] flex items-center justify-center p-4">
          <div className="bg-white border-3 border-black rounded-[32px] w-full max-w-md p-7 shadow-[10px_10px_0px_#000000]">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] font-black text-gray-400 italic uppercase tracking-widest">Rate</div>
                <div className="text-2xl font-black italic tracking-tighter">用餐评价</div>
              </div>
              <button onClick={() => setShowRatingModal(false)} className="bg-black text-white p-2 rounded-full">
                <X size={18} />
              </button>
            </div>

            <div className="mt-6">
              <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">评分</div>
              <div className="flex items-center gap-2">
                {Array.from({ length: 5 }, (_, i) => {
                  const v = i + 1;
                  const on = v <= ratingStars;
                  return (
                    <button
                      key={v}
                      onClick={() => setRatingStars(v)}
                      className={`w-12 h-12 rounded-2xl border-2 border-black flex items-center justify-center ${on ? 'bg-[#FFD600]' : 'bg-white'}`}
                    >
                      <Star size={22} className={on ? 'text-black' : 'text-gray-300'} fill={on ? 'currentColor' : 'none'} />
                    </button>
                  );
                })}
              </div>

              <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-6 mb-3">评价（可选）</div>
              <textarea
                value={ratingText}
                onChange={(e) => setRatingText(e.target.value)}
                placeholder="说说口味、速度、服务…"
                className="w-full min-h-24 border-3 border-black rounded-2xl p-4 font-bold outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <button
                onClick={() => { setShowRatingModal(false); setOrderStatus(null); }}
                className="bg-white border-3 border-black py-3 rounded-2xl shadow-[6px_6px_0px_#000000] font-black"
              >
                跳过
              </button>
              <button
                onClick={() => {
                  const storeId = lastOrderStoreId;
                  if (storeId) {
                    setStoreList(prev => prev.map(s => {
                      if (s.id !== storeId) return s;
                      const count = Number(s.scoreCount || 0);
                      const oldScore = Number(s.score || 0);
                      const nextCount = Math.max(0, count) + 1;
                      const nextScore = nextCount > 0 ? ((oldScore * Math.max(0, count)) + ratingStars) / nextCount : ratingStars;
                      return { ...s, score: Number(nextScore.toFixed(1)), scoreCount: nextCount };
                    }));
                  }
                  setShowRatingModal(false);
                  setOrderStatus(null);
                }}
                className="bg-[#FFD600] border-3 border-black py-3 rounded-2xl shadow-[6px_6px_0px_#000000] font-black"
              >
                提交
              </button>
            </div>
          </div>
        </div>
      )}

      {meOverlay && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[500] flex items-center justify-center p-4">
          <div className="bg-white border-3 border-black rounded-[32px] w-full max-w-md p-7 shadow-[10px_10px_0px_#000000]">
            <div className="flex items-center justify-between">
              <div className="text-2xl font-black italic tracking-tighter">{meOverlay.title}</div>
              <button onClick={() => setMeOverlay(null)} className="bg-black text-white p-2 rounded-full">
                <X size={18} />
              </button>
            </div>
            <div className="mt-4 text-sm font-bold text-gray-600 leading-relaxed">{meOverlay.desc}</div>
            <button onClick={() => setMeOverlay(null)} className="mt-6 w-full bg-[#FFD600] border-3 border-black py-3 rounded-2xl shadow-[6px_6px_0px_#000000] font-black">
              知道了
            </button>
          </div>
        </div>
      )}

      {isSearchOpen && <SearchOverlay />}
      {isMessagesOpen && <MessagesOverlay />}
      {isPioneerOpen && <PioneerOverlay />}
      {isRelayRulesOpen && <RelayRulesPage />}
      {isAcceptHelpOpen && <AcceptHelpOverlay />}
      {isFoodFilterOpen && <FoodFilterOverlay />}
       {isPostHelpOpen && <PostHelpOverlay />} 
  
       {/* 底部导航 */} 
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-lg h-[76px] bg-white border-3 border-black rounded-[28px] shadow-[10px_10px_0px_rgba(0,0,0,1)] flex items-center justify-between px-10 z-[200]"> 
        <button onClick={() => setActiveTab('home')} className={`w-12 h-12 flex items-center justify-center transition-colors ${activeTab === 'home' ? 'text-[#FF6B00]' : 'text-gray-400'}`}> 
           <LayoutGrid size={30} strokeWidth={activeTab === 'home' ? 3 : 2} /> 
        </button> 
        <button onClick={() => setActiveTab('food')} className={`w-12 h-12 flex items-center justify-center transition-colors ${activeTab === 'food' ? 'text-[#FF6B00]' : 'text-gray-400'}`}> 
           <Store size={30} strokeWidth={activeTab === 'food' ? 3 : 2} /> 
        </button> 
        <button onClick={() => setIsBlindBoxOpen(true)} className="relative -top-9 group"> 
          <div className="w-[74px] h-[74px] bg-[#FFD600] border-4 border-black rounded-[26px] shadow-[0px_8px_0px_#000000] flex items-center justify-center transform -rotate-12 group-hover:rotate-0 transition-transform"> 
             <Dices size={38} className="text-black" /> 
          </div> 
        </button> 
        <button onClick={() => setActiveTab('sos')} className={`w-12 h-12 flex items-center justify-center transition-colors ${activeTab === 'sos' ? 'text-[#FF6B00]' : 'text-gray-400'}`}> 
           <HandHelping size={30} strokeWidth={activeTab === 'sos' ? 3 : 2} /> 
        </button> 
        <button onClick={() => setActiveTab('me')} className={`w-12 h-12 flex items-center justify-center transition-colors ${activeTab === 'me' ? 'text-[#FF6B00]' : 'text-gray-400'}`}> 
           <User size={30} strokeWidth={activeTab === 'me' ? 3 : 2} /> 
        </button> 
       </nav> 
     </div> 
   ); 
 }; 
  
 export default App;
