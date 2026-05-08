import request from "@/utils/request"

export function getRoads(type = null) {                                                                                                                                                                                                                                                                         
      return request({
          url: '/roads',
          method: 'get',
          params: type ? { road_type: type } : {}
      })
  }