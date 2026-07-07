using System;
using System.Collections.Generic;

namespace OrderManagement.API.Models
{
    public class OrderDto
    {
        public int OrderId { get; set; }
        public string InvoiceNo { get; set; }
        public int ClientId { get; set; }
        public DateTime InvoiceDate { get; set; }
        public string ReferenceNo { get; set; }
        public string Note { get; set; }
        public decimal TotalExcl { get; set; }
        public decimal TotalTax { get; set; }
        public decimal TotalIncl { get; set; }
        public string Status { get; set; }

        public ClientDto Client { get; set; }
        public List<OrderItemDto> OrderItems { get; set; } = new List<OrderItemDto>();
    }

    public class CreateOrderDto
    {
        public string InvoiceNo { get; set; }
        public int ClientId { get; set; }
        public DateTime InvoiceDate { get; set; }
        public string ReferenceNo { get; set; }
        public string Note { get; set; }
        public string Status { get; set; } = "Pending";
        public List<CreateOrderItemDto> OrderItems { get; set; } = new List<CreateOrderItemDto>();
    }

    public class CreateOrderItemDto
    {
        public int ItemId { get; set; }
        public int Quantity { get; set; }
        public decimal TaxRate { get; set; }
        public string Note { get; set; }
    }
}
