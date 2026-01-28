import React, { Component, createRef } from 'react'
import request from '../utils/request'

export default class Login extends Component {
    username = createRef()
    password = createRef()
    render() {
        return (
            <div>
                账号：
                <input type='text' ref={this.username}></input>
                <br />
                密码：
                <input type='password' ref={this.password}></input>
                <button onClick={() => {
                    console.log(this.username.current.value, this.password.current.value);
                    // mock 登陆
                    request("/users/login", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            username: this.username.current.value,
                            password: this.password.current.value
                        })
                    }).then(res => {
                        console.log(res.data);
                        if (res.data.ok) {
                            localStorage.setItem("token", "token123")
                            this.props.history.push("/center")
                        } else {
                            alert("用户名与密码不匹配")
                        }
                    })
                }}>登陆</button>
            </div>
        )
    }
}
