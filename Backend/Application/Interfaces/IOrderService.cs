using System.Collections.Generic;
using System.Threading.Tasks;
using OrderManagement.API.Models;

namespace OrderManagement.Application.Interfaces
{
    public interface IOrderService
    {
        Task<List<ClientDto>> GetAllClientsAsync();
        Task<ClientDto> GetClientByIdAsync(int clientId);
        Task<List<ItemDto>> GetAllItemsAsync();
        Task<List<OrderDto>> GetAllOrdersAsync();
        Task<OrderDto> GetOrderByIdAsync(int orderId);
        Task<OrderDto> CreateOrderAsync(CreateOrderDto createOrderDto);
        Task<OrderDto> UpdateOrderAsync(int orderId, CreateOrderDto updateOrderDto);
        Task<bool> DeleteOrderAsync(int orderId);
    }
}
