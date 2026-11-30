import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCa2I08wmNFWG37agpooxxvc1kwz_Yeu1Y",
  authDomain: "xpower-919dc.firebaseapp.com",
  databaseURL: "https://xpower-919dc-default-rtdb.firebaseio.com",
  projectId: "xpower-919dc",
  storageBucket: "xpower-919dc.firebasestorage.app",
  messagingSenderId: "673586673644",
  appId: "1:673586673644:web:f3ba825a03708606d472c9"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

window.addEventListener('load', () => {
    console.log("✅ تم تفعيل المزامنة التلقائية بنجاح...");
    
    const ordersRef = ref(db, 'orders');
    let isInitialLoad = true; 

    onValue(ordersRef, (snapshot) => {
        const data = snapshot.val();
        if (isInitialLoad) {
            isInitialLoad = false;
            return;
        }
        if (data) {
            localStorage.setItem('orders', JSON.stringify(data));
            console.log("🔄 تم اكتشاف تغيير من جهاز آخر، جاري تحديث الصفحة...");
            window.location.reload(); 
        }
    });
});