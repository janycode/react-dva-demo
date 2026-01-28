import { getCinemaListService } from "../services/maizuo";

export default {

    namespace: 'maizuo',

    state: {
        isShow: true,
        list: []
    },

    reducers: {
        hide(prevState, action) {
            return { ...prevState, isShow: false }
        },
        show(prevState, action) {
            return { ...prevState, isShow: true }
        },
        changeCinemaList(prevState, { payload }) {
            return { ...prevState, list: payload }
        }
    },

    subscriptions: {
        setup({ dispatch, history }) {
            console.log("初始化");
        },
    },

    // 异步：redux-saga 生成器函数
    effects: {
        *getCinemaList({ payload }, { call, put }) {
            const res = yield call(getCinemaListService)
            console.log(res.data.data.cinemas);
            yield put({
                type: "changeCinemaList",
                payload: res.data.data.cinemas
            })
        }
    },
};
