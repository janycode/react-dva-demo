import React, { Component } from 'react'
import Tabbar from '../components/Tabbar'
import { connect } from 'dva'

class App extends Component {
    render() {
        return (
            <div>
                {this.props.children}
                {this.props.isShow && <Tabbar></Tabbar>}
            </div>
        )
    }
}
// 高阶组件：会给 this.props 中携带 state
export default connect((state) => {
    console.log(state); //{maizuo: {isShow: true}}
    return {
        a: 1,
        isShow: state.maizuo.isShow
    }
})(App)