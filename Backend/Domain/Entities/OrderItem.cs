using System;

namespace OrderManagement.Domain.Entities
{
    public class OrderItem
    {
        public int OrderItemId { get; set; }
        public int OrderId { get; set; }
        public int ItemId { get; set; }
        public int Quantity { get; set; }
        public decimal Price { get; set; }
        public decimal TaxRate { get; set; }
        public decimal ExclAmount { get; set; }
        public decimal TaxAmount { get; set; }
        public decimal InclAmount { get; set; }
        public string Note { get; set; }
        public DateTime CreatedDate { get; set; }

        // Navigation properties
        public Order Order { get; set; }
        public Item Item { get; set; }
    }
}
