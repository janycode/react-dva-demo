import { connect } from 'dva';
import React, { Component } from 'react'

class Detail extends Component {
    state = {
         id: 0
     }
    componentDidMount() {
        //接收列表页传过来的属性
        console.log(this.props.match.params.myid);
        this.setState({
            id: this.props.match.params.myid
        })
        // 使用名字空间
        this.props.dispatch({
            type: "maizuo/hide"
        })
    }
    componentWillUnmount() {
        this.props.dispatch({
            type: "maizuo/show"
        })
    }
    render() {
        return (
            <div>Detail-{this.state.id}</div>
        )
    }
}
// 高阶组件，默认就带了 this.props.dispatch()
export default connect()(Detail)