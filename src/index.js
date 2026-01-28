import dva from 'dva';
import './index.css';

// 1. Initialize
const app = dva({
    // 切换路由模式：默认是 hash
    history: require("history").createBrowserHistory()
});

// 2. Plugins
// app.use({});

// 3. Model
app.model(require('./models/maizuo').default);  //注册带命名空间的 store，如 maizuo
// app.model(require('./models/aaa').default);  //注册带命名空间的 store，如 aaa
// app.model(require('./models/bbb').default);  //注册带命名空间的 store，如 bbb

// 4. Router
app.router(require('./router').default);

// 5. Start
app.start('#root');
