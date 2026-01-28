import React, { Component } from 'react'
import request from '../utils/request'

export default class Film extends Component {
    state = {
        filmList: []
    }
    componentDidMount() {
        request("https://m.maizuo.com/gateway?cityId=440300&pageNum=1&pageSize=10&type=1&k=9446819", {
            headers: {
                'x-client-info': '{ "a": "3000", "ch": "1002", "v": "5.2.1", "e": "17689720181688867040133121" }',
                'x-host': 'mall.film-ticket.film.list'
            }
        }).then(res => {
            console.log(res.data.data.films);
            this.setState({
                filmList: res.data.data.films
            })
        })
    }
    render() {
        return (
            <div>
                {
                    this.state.filmList.map(item => 
                        <li key={item.filmId} onClick={() => {
                            // console.log(this.props);
                            this.props.history.push(`/detail/${item.filmId}`)
                        }}>{item.name}</li>
                    )
                }
            </div>
        )
    }
}
