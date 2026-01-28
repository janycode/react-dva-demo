import { withRouter } from 'dva/router';
import React, { Component } from 'react'
import request from '../utils/request';

export default class Center extends Component {
  render() {
    return (
        <div>
            Center
            <WithChild></WithChild>
      </div>
    )
  }
}


class Child extends Component {
    componentDidMount() { 
        // CORS 跨域，需要配置 .webpackrc (JSON 字符串格式) 反向代理
        // url: https://m.maoyan.com/ajax/comingList?ci=73&token=&limit=10&optimus_risk_level=71&optimus_code=10
        request("/ajax/comingList?ci=73&token=&limit=10&optimus_risk_level=71&optimus_code=10").then(res => {
            console.log(res.data);
        })

        // mock 数据测试：./mock/api.js
        request("/users").then(res => {
            console.log("mock /users =", res.data);  //{name: 'jerry', age: 22, location: 'china'}
        })
     }
    render() {
        return (
            <div>
                <button onClick={() => {
                    console.log(this.props);
                    localStorage.removeItem("token")
                    this.props.history.push("/login")
                }}>退出登陆</button>
            </div>
        )
    }
}

const WithChild = withRouter(Child)