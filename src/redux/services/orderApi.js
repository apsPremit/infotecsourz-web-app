import baseApi from '../baseApi';
import { tag } from '../tag';

const orderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getOrders: builder.query({
      query: (userId) => ({
        url: `/orders/${userId}/orders`,
        method: 'GET',
      }),
      providesTags: [tag.ORDERS],
    }),
    getOrder: builder.query({
      query: (orderId) => ({
        url: `/orders/${orderId}`,
        method: 'GET',
      }),
    }),
  }),
});

export const { useGetOrdersQuery, useGetOrderQuery } = orderApi;
