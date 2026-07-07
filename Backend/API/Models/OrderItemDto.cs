namespace OrderManagement.API.Models
{
    public class OrderItemDto
    {
        public int OrderItemId { get; set; }
        public int ItemId { get; set; }
        public int Quantity { get; set; }
        public decimal Price { get; set; }
        public decimal TaxRate { get; set; }
        public decimal ExclAmount { get; set; }
        public decimal TaxAmount { get; set; }
        public decimal InclAmount { get; set; }
        public string Note { get; set; }
    }
}
