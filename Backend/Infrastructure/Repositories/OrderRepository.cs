using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using OrderManagement.Application.Interfaces;
using OrderManagement.Domain.Entities;
using OrderManagement.Infrastructure.Data;

namespace OrderManagement.Infrastructure.Repositories
{
    public class OrderRepository : IOrderRepository
    {
        private readonly OrderManagementContext _context;

        // In-memory fallback storage when DB is unavailable
        private static readonly List<Order> _inMemoryOrders = new List<Order>();
        private static int _nextOrderId = 1;
        private static int _nextOrderItemId = 1;

        public OrderRepository(OrderManagementContext context)
        {
            _context = context;
        }

        public async Task<List<Order>> GetAllOrdersAsync()
        {
            try
            {
                return await _context.Orders
                    .Include(o => o.Client)
                    .Include(o => o.OrderItems)
                    .ThenInclude(oi => oi.Item)
                    .OrderByDescending(o => o.CreatedDate)
                    .ToListAsync();
            }
            catch (Exception)
            {
                // Return in-memory orders when DB is unavailable
                return _inMemoryOrders.OrderByDescending(o => o.CreatedDate).ToList();
            }
        }

        public async Task<Order> GetOrderByIdAsync(int orderId)
        {
            try
            {
                return await _context.Orders
                    .Include(o => o.Client)
                    .Include(o => o.OrderItems)
                    .ThenInclude(oi => oi.Item)
                    .FirstOrDefaultAsync(o => o.OrderId == orderId);
            }
            catch (Exception)
            {
                return _inMemoryOrders.FirstOrDefault(o => o.OrderId == orderId);
            }
        }

        public async Task<Order> GetOrderByInvoiceNoAsync(string invoiceNo)
        {
            try
            {
                return await _context.Orders
                    .Include(o => o.Client)
                    .Include(o => o.OrderItems)
                    .ThenInclude(oi => oi.Item)
                    .FirstOrDefaultAsync(o => o.InvoiceNo == invoiceNo);
            }
            catch (Exception)
            {
                return _inMemoryOrders.FirstOrDefault(o => o.InvoiceNo == invoiceNo);
            }
        }

        public async Task<Order> AddOrderAsync(Order order)
        {
            try
            {
                order.CreatedDate = DateTime.Now;
                order.UpdatedDate = DateTime.Now;
                _context.Orders.Add(order);
                await _context.SaveChangesAsync();
                return order;
            }
            catch (Exception)
            {
                // Save to in-memory list as fallback
                order.OrderId = _nextOrderId++;
                order.CreatedDate = DateTime.Now;
                order.UpdatedDate = DateTime.Now;

                foreach (var oi in order.OrderItems)
                {
                    oi.OrderItemId = _nextOrderItemId++;
                    oi.OrderId = order.OrderId;
                }

                _inMemoryOrders.Add(order);
                return order;
            }
        }

        public async Task<Order> UpdateOrderAsync(Order order)
        {
            try
            {
                var existingOrder = await _context.Orders
                    .Include(o => o.OrderItems)
                    .FirstOrDefaultAsync(o => o.OrderId == order.OrderId);
                if (existingOrder == null)
                    throw new Exception($"Order with ID {order.OrderId} not found");

                existingOrder.InvoiceNo = order.InvoiceNo;
                existingOrder.ClientId = order.ClientId;
                existingOrder.InvoiceDate = order.InvoiceDate;
                existingOrder.ReferenceNo = order.ReferenceNo;
                existingOrder.Note = order.Note;
                existingOrder.Status = order.Status;
                existingOrder.TotalExcl = order.TotalExcl;
                existingOrder.TotalTax = order.TotalTax;
                existingOrder.TotalIncl = order.TotalIncl;
                existingOrder.UpdatedDate = DateTime.Now;

                // Update order items
                _context.OrderItems.RemoveRange(existingOrder.OrderItems);
                existingOrder.OrderItems = order.OrderItems;

                await _context.SaveChangesAsync();
                return existingOrder;
            }
            catch (Exception)
            {
                var idx = _inMemoryOrders.FindIndex(o => o.OrderId == order.OrderId);
                if (idx == -1)
                    throw new Exception($"Order with ID {order.OrderId} not found (in-memory)");

                // Replace in-memory entry
                foreach (var oi in order.OrderItems)
                {
                    if (oi.OrderItemId == 0) oi.OrderItemId = _nextOrderItemId++;
                    oi.OrderId = order.OrderId;
                }

                order.UpdatedDate = DateTime.Now;
                _inMemoryOrders[idx] = order;
                return order;
            }
        }

        public async Task<bool> DeleteOrderAsync(int orderId)
        {
            try
            {
                var order = await _context.Orders.FirstOrDefaultAsync(o => o.OrderId == orderId);
                if (order == null)
                    return false;

                _context.Orders.Remove(order);
                await _context.SaveChangesAsync();
                return true;
            }
            catch (Exception)
            {
                var removed = _inMemoryOrders.RemoveAll(o => o.OrderId == orderId) > 0;
                return removed;
            }
        }
    }
}
