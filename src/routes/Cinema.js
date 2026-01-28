import { connect } from 'dva'
import React, { Component } from 'react'

class Cinema extends Component {
    componentDidMount() {
        if (this.props.list.length === 0) {
            // dispatch，使用名字空间
            this.props.dispatch({
                type: "maizuo/getCinemaList"
            })
        } else {
            console.log("走缓存", this.props.list);
        }
    }
    render() {
        return (
            <div>
                {
                    this.props.list.map(item => 
                        <li key={item.cinemaId}>{item.name}</li>
                    )
                }
            </div>
        )
    }
}
// 高阶组件：给 this.props 赋值携带的 state 和 dispatch
export default connect((state) => {
    return {
        list: state.maizuo.list
    }
})(Cinema)
