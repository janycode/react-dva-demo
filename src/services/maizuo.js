import request from "../utils/request";

export function getCinemaListService() {
    return request("https://m.maizuo.com/gateway?cityId=440300&ticketFlag=1&k=4097412", {
        headers: {
            'x-client-info': '{ "a": "3000", "ch": "1002", "v": "5.2.1", "e": "17689720181688867040133121" }',
            'x-host': 'mall.film-ticket.cinema.list'
        }
    })
}