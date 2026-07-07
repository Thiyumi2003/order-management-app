using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using OrderManagement.API.Models;
using OrderManagement.Application.Interfaces;
using OrderManagement.Domain.Entities;

namespace OrderManagement.Application.Services
{
    public class OrderService : IOrderService
    {
        private readonly IClientRepository _clientRepository;
        private readonly IItemRepository _itemRepository;
        private readonly IOrderRepository _orderRepository;

        public OrderService(
            IClientRepository clientRepository,
            IItemRepository itemRepository,
            IOrderRepository orderRepository)
        {
            _clientRepository = clientRepository;
            _itemRepository = itemRepository;
            _orderRepository = orderRepository;
        }

        public async Task<List<ClientDto>> GetAllClientsAsync()
        {
            var clients = await _clientRepository.GetAllClientsAsync();
            return clients.Select(c => MapClientToDto(c)).ToList();
        }

        public async Task<ClientDto> GetClientByIdAsync(int clientId)
        {
            var client = await _clientRepository.GetClientByIdAsync(clientId);
            return client != null ? MapClientToDto(client) : null;
        }

        public async Task<List<ItemDto>> GetAllItemsAsync()
        {
            var items = await _itemRepository.GetAllItemsAsync();
            return items.Select(i => MapItemToDto(i)).ToList();
        }

        public async Task<List<OrderDto>> GetAllOrdersAsync()
        {
            var orders = await _orderRepository.GetAllOrdersAsync();
            return orders.Select(o => MapOrderToDto(o)).ToList();
        }

        public async Task<OrderDto> GetOrderByIdAsync(int orderId)
        {
            var order = await _orderRepository.GetOrderByIdAsync(orderId);
            return order != null ? MapOrderToDto(order) : null;
        }

        public async Task<OrderDto> CreateOrderAsync(CreateOrderDto createOrderDto)
        {
            // Create order entity
            var order = new Order
            {
                InvoiceNo = createOrderDto.InvoiceNo,
                ClientId = createOrderDto.ClientId,
                InvoiceDate = createOrderDto.InvoiceDate,
                ReferenceNo = createOrderDto.ReferenceNo,
                Note = createOrderDto.Note,
                Status = createOrderDto.Status ?? "Pending",
                CreatedDate = DateTime.Now,
                UpdatedDate = DateTime.Now
            };

            // Add order items with calculations
            var orderItems = new List<OrderItem>();
            decimal totalExcl = 0;
            decimal totalTax = 0;

            foreach (var itemDto in createOrderDto.OrderItems)
            {
                var item = await _itemRepository.GetItemByIdAsync(itemDto.ItemId);
                if (item == null)
                    throw new Exception($"Item with ID {itemDto.ItemId} not found");

                // Calculate amounts
                decimal exclAmount = itemDto.Quantity * item.Price;
                decimal taxAmount = exclAmount * itemDto.TaxRate / 100;
                decimal inclAmount = exclAmount + taxAmount;

                var orderItem = new OrderItem
                {
                    ItemId = itemDto.ItemId,
                    Quantity = itemDto.Quantity,
                    Price = item.Price,
                    TaxRate = itemDto.TaxRate,
                    ExclAmount = exclAmount,
                    TaxAmount = taxAmount,
                    InclAmount = inclAmount,
                    Note = itemDto.Note,
                    CreatedDate = DateTime.Now
                };

                orderItems.Add(orderItem);
                totalExcl += exclAmount;
                totalTax += taxAmount;
            }

            order.OrderItems = orderItems;
            order.TotalExcl = totalExcl;
            order.TotalTax = totalTax;
            order.TotalIncl = totalExcl + totalTax;

            // Save order
            var savedOrder = await _orderRepository.AddOrderAsync(order);
            return MapOrderToDto(savedOrder);
        }

        public async Task<OrderDto> UpdateOrderAsync(int orderId, CreateOrderDto updateOrderDto)
        {
            var existingOrder = await _orderRepository.GetOrderByIdAsync(orderId);
            if (existingOrder == null)
                throw new Exception($"Order with ID {orderId} not found");

            // Update basic fields
            existingOrder.InvoiceNo = updateOrderDto.InvoiceNo;
            existingOrder.ClientId = updateOrderDto.ClientId;
            existingOrder.InvoiceDate = updateOrderDto.InvoiceDate;
            existingOrder.ReferenceNo = updateOrderDto.ReferenceNo;
            existingOrder.Note = updateOrderDto.Note;
            existingOrder.Status = updateOrderDto.Status ?? existingOrder.Status;
            existingOrder.UpdatedDate = DateTime.Now;

            // Recalculate totals
            decimal totalExcl = 0;
            decimal totalTax = 0;

            existingOrder.OrderItems.Clear();

            foreach (var itemDto in updateOrderDto.OrderItems)
            {
                var item = await _itemRepository.GetItemByIdAsync(itemDto.ItemId);
                if (item == null)
                    throw new Exception($"Item with ID {itemDto.ItemId} not found");

                // Calculate amounts
                decimal exclAmount = itemDto.Quantity * item.Price;
                decimal taxAmount = exclAmount * itemDto.TaxRate / 100;
                decimal inclAmount = exclAmount + taxAmount;

                var orderItem = new OrderItem
                {
                    ItemId = itemDto.ItemId,
                    Quantity = itemDto.Quantity,
                    Price = item.Price,
                    TaxRate = itemDto.TaxRate,
                    ExclAmount = exclAmount,
                    TaxAmount = taxAmount,
                    InclAmount = inclAmount,
                    Note = itemDto.Note,
                    CreatedDate = DateTime.Now
                };

                existingOrder.OrderItems.Add(orderItem);
                totalExcl += exclAmount;
                totalTax += taxAmount;
            }

            existingOrder.TotalExcl = totalExcl;
            existingOrder.TotalTax = totalTax;
            existingOrder.TotalIncl = totalExcl + totalTax;

            // Update order
            var updatedOrder = await _orderRepository.UpdateOrderAsync(existingOrder);
            return MapOrderToDto(updatedOrder);
        }

        public async Task<bool> DeleteOrderAsync(int orderId)
        {
            return await _orderRepository.DeleteOrderAsync(orderId);
        }

        // Helper methods for mapping
        private ClientDto MapClientToDto(Client client)
        {
            return new ClientDto
            {
                ClientId = client.ClientId,
                ClientName = client.ClientName,
                Address1 = client.Address1,
                Address2 = client.Address2,
                Address3 = client.Address3,
                Suburb = client.Suburb,
                State = client.State,
                PostCode = client.PostCode
            };
        }

        private ItemDto MapItemToDto(Item item)
        {
            return new ItemDto
            {
                ItemId = item.ItemId,
                ItemCode = item.ItemCode,
                Description = item.Description,
                Price = item.Price
            };
        }

        private OrderDto MapOrderToDto(Order order)
        {
            return new OrderDto
            {
                OrderId = order.OrderId,
                InvoiceNo = order.InvoiceNo,
                ClientId = order.ClientId,
                InvoiceDate = order.InvoiceDate,
                ReferenceNo = order.ReferenceNo,
                Note = order.Note,
                TotalExcl = order.TotalExcl,
                TotalTax = order.TotalTax,
                TotalIncl = order.TotalIncl,
                Status = order.Status,
                Client = order.Client != null ? MapClientToDto(order.Client) : null,
                OrderItems = order.OrderItems?.Select(oi => new OrderItemDto
                {
                    OrderItemId = oi.OrderItemId,
                    ItemId = oi.ItemId,
                    Quantity = oi.Quantity,
                    Price = oi.Price,
                    TaxRate = oi.TaxRate,
                    ExclAmount = oi.ExclAmount,
                    TaxAmount = oi.TaxAmount,
                    InclAmount = oi.InclAmount,
                    Note = oi.Note
                }).ToList()
            };
        }
    }
}
